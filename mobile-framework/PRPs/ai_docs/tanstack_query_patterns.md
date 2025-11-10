# TanStack Query Patterns for React Native

## Setup (Already configured)
```typescript
// lib/query-client.ts is already set up
// _layout.tsx wraps app with QueryClientProvider
```

## Queries (Fetching Data)

### Basic Query
```typescript
import { useQuery } from '@tanstack/react-query'

function PostsList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/posts`)
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  if (isLoading) return <Loading />
  if (error) return <Text>Error: {error.message}</Text>

  return <FlatList data={data} renderItem={...} />
}
```

### Query with Parameters
```typescript
const { data } = useQuery({
  queryKey: ['post', id],  // Include params in key
  queryFn: () => api.posts.get(id)
})
```

### Dependent Queries
```typescript
const { data: user } = useQuery({
  queryKey: ['user'],
  queryFn: () => api.user.get()
})

const { data: posts } = useQuery({
  queryKey: ['posts', user?.id],
  queryFn: () => api.posts.byUser(user!.id),
  enabled: !!user  // Only run when user is loaded
})
```

### Paginated Query
```typescript
const [page, setPage] = useState(1)

const { data, isFetching } = useQuery({
  queryKey: ['posts', page],
  queryFn: () => api.posts.list({ page, limit: 20 }),
  placeholderData: (prev) => prev  // Keep previous data while loading
})
```

### Infinite Query
```typescript
import { useInfiniteQuery } from '@tanstack/react-query'

const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage
} = useInfiniteQuery({
  queryKey: ['posts'],
  queryFn: ({ pageParam = 1 }) => api.posts.list({ page: pageParam }),
  getNextPageParam: (lastPage, pages) => {
    return lastPage.hasMore ? pages.length + 1 : undefined
  },
  initialPageParam: 1
})

// In FlatList
<FlatList
  data={data?.pages.flatMap(page => page.items)}
  onEndReached={() => hasNextPage && fetchNextPage()}
  ListFooterComponent={isFetchingNextPage ? <Loading /> : null}
/>
```

## Mutations (Modifying Data)

### Basic Mutation
```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'

function CreatePostForm() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: CreatePostInput) => api.posts.create(data),
    onSuccess: () => {
      // Refetch posts
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  })

  return (
    <Pressable
      onPress={() => mutation.mutate({ title: 'New Post' })}
      disabled={mutation.isPending}
    >
      <Text>{mutation.isPending ? 'Creating...' : 'Create'}</Text>
    </Pressable>
  )
}
```

### Optimistic Updates
```typescript
const mutation = useMutation({
  mutationFn: api.posts.update,
  onMutate: async (updatedPost) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ['posts'] })

    // Snapshot previous value
    const previous = queryClient.getQueryData(['posts'])

    // Optimistically update
    queryClient.setQueryData(['posts'], (old) =>
      old.map(p => p.id === updatedPost.id ? updatedPost : p)
    )

    return { previous }
  },
  onError: (err, variables, context) => {
    // Rollback on error
    queryClient.setQueryData(['posts'], context.previous)
  },
  onSettled: () => {
    // Always refetch after error or success
    queryClient.invalidateQueries({ queryKey: ['posts'] })
  }
})
```

### Multiple Mutations
```typescript
const updateMutation = useMutation({
  mutationFn: api.posts.update
})

const deleteMutation = useMutation({
  mutationFn: api.posts.delete,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['posts'] })
    router.back()
  }
})

<Pressable onPress={() => updateMutation.mutate(data)}>Update</Pressable>
<Pressable onPress={() => deleteMutation.mutate(id)}>Delete</Pressable>
```

## Advanced Patterns

### Prefetching
```typescript
const queryClient = useQueryClient()

// Prefetch on navigation
const handleNavigate = (id: string) => {
  queryClient.prefetchQuery({
    queryKey: ['post', id],
    queryFn: () => api.posts.get(id)
  })
  router.push(`/post/${id}`)
}
```

### Query Invalidation
```typescript
// Invalidate specific query
queryClient.invalidateQueries({ queryKey: ['posts'] })

// Invalidate multiple related queries
queryClient.invalidateQueries({ queryKey: ['posts'], exact: false })

// Invalidate and refetch immediately
queryClient.invalidateQueries({ queryKey: ['posts'], refetchType: 'active' })
```

### Manual Cache Updates
```typescript
// Set query data directly
queryClient.setQueryData(['post', id], newData)

// Update based on previous
queryClient.setQueryData(['posts'], (old) => [...old, newPost])
```

### Retry Logic
```typescript
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: api.posts.list,
  retry: 3,  // Retry 3 times
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000)
})
```

### Stale Time Configuration
```typescript
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: api.posts.list,
  staleTime: 5 * 60 * 1000,  // Consider fresh for 5 minutes
  gcTime: 10 * 60 * 1000      // Keep in cache for 10 minutes
})
```

## React Native Specific

### Pull to Refresh
```typescript
function PostsList() {
  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['posts'],
    queryFn: api.posts.list
  })

  return (
    <FlatList
      data={data}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={refetch}
        />
      }
      renderItem={({ item }) => <PostCard post={item} />}
    />
  )
}
```

### Focus Refetching
```typescript
import { useFocusEffect } from 'expo-router'
import { useCallback } from 'react'

function PostDetail() {
  const { data, refetch } = useQuery({
    queryKey: ['post', id],
    queryFn: () => api.posts.get(id)
  })

  // Refetch when screen gains focus
  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [refetch])
  )

  return <PostView post={data} />
}
```

### Offline Support
```typescript
// Configure in query-client.ts
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      networkMode: 'offlineFirst',  // Use cache when offline
    }
  }
})

// Handle offline state in component
import NetInfo from '@react-native-community/netinfo'

const { isConnected } = NetInfo.useNetInfo()

const { data, isError } = useQuery({
  queryKey: ['posts'],
  queryFn: api.posts.list,
  enabled: isConnected  // Only fetch when online
})
```

## API Client Pattern
```typescript
// lib/api/posts.ts
export const postsApi = {
  list: async (params?: ListParams) => {
    const res = await fetch(`${API_URL}/posts?${new URLSearchParams(params)}`)
    if (!res.ok) throw new Error('Failed to fetch posts')
    return res.json()
  },

  get: async (id: string) => {
    const res = await fetch(`${API_URL}/posts/${id}`)
    if (!res.ok) throw new Error('Failed to fetch post')
    return res.json()
  },

  create: async (data: CreatePostInput) => {
    const res = await fetch(`${API_URL}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to create post')
    return res.json()
  },

  update: async (id: string, data: UpdatePostInput) => {
    const res = await fetch(`${API_URL}/posts/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update post')
    return res.json()
  },

  delete: async (id: string) => {
    const res = await fetch(`${API_URL}/posts/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Failed to delete post')
  }
}
```

## Error Handling
```typescript
const { data, error, isError } = useQuery({
  queryKey: ['posts'],
  queryFn: api.posts.list
})

if (isError) {
  return (
    <View className="flex-1 items-center justify-center p-4">
      <Text className="text-destructive text-lg mb-4">
        {error.message}
      </Text>
      <Pressable onPress={() => refetch()}>
        <Text className="text-primary">Retry</Text>
      </Pressable>
    </View>
  )
}
```
