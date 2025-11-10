---
description: Create a new screen with routing, state management, and proper structure
---

You are creating a new React Native screen using Expo Router.

## Screen Information
Ask the user for:
1. **Screen name** (e.g., "ProductDetail", "Settings")
2. **Route path** (e.g., "products/[id]", "settings/profile")
3. **Screen type**: List, Detail, Form, or Custom

## Steps

### 1. Determine File Path
Based on route path, create file in `app/` directory:
- `products/[id]` → `app/products/[id].tsx`
- `settings/profile` → `app/settings/profile.tsx`
- `home` → `app/home.tsx` or `app/home/index.tsx`

### 2. Use Template Based on Type

#### List Screen
```typescript
import { View, FlatList, RefreshControl } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { Loading } from '@/components/ui/loading'
import { EmptyState } from '@/components/ui/empty-state'

export default function {ScreenName}Screen() {
  const { data, isLoading, error, refetch, isRefreshing } = useQuery({
    queryKey: ['{resource}'],
    queryFn: () => api.{resource}.list()
  })

  if (isLoading) {
    return <Loading message="Loading..." />
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-destructive mb-4">{error.message}</Text>
        <Pressable onPress={() => refetch()} className="bg-primary px-4 py-2 rounded-md">
          <Text className="text-primary-foreground">Retry</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={data}
        renderItem={({ item }) => <{Resource}Card item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4"
        ItemSeparatorComponent={() => <View className="h-3" />}
        ListEmptyComponent={
          <EmptyState
            title="No items"
            description="No items found"
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refetch}
          />
        }
      />
    </View>
  )
}
```

#### Detail Screen
```typescript
import { ScrollView, View, Text } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import { Loading } from '@/components/ui/loading'

export default function {ScreenName}Screen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  const { data, isLoading, error } = useQuery({
    queryKey: ['{resource}', id],
    queryFn: () => api.{resource}.get(id!)
  })

  if (isLoading) return <Loading />

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-destructive">{error.message}</Text>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-4">
        <Text className="text-2xl font-bold text-foreground mb-4">
          {data.title}
        </Text>
        <Text className="text-base text-muted-foreground">
          {data.description}
        </Text>
        {/* Add more content */}
      </View>
    </ScrollView>
  )
}
```

#### Form Screen
```typescript
import { ScrollView, View, Text, Pressable, KeyboardAvoidingView, Platform } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { router } from 'expo-router'
import { Input } from '@/components/ui/input'

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function {ScreenName}Screen() {
  const queryClient = useQueryClient()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const mutation = useMutation({
    mutationFn: (data: FormData) => api.{resource}.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['{resource}'] })
      router.back()
    },
  })

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView className="flex-1 bg-background">
        <View className="p-4">
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Title"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.title?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Description"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                multiline
                numberOfLines={4}
                error={errors.description?.message}
              />
            )}
          />

          <Pressable
            onPress={handleSubmit((data) => mutation.mutate(data))}
            disabled={mutation.isPending}
            className="bg-primary px-4 py-3 rounded-md mt-4"
          >
            <Text className="text-primary-foreground font-semibold text-center">
              {mutation.isPending ? 'Saving...' : 'Save'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
```

### 3. Create API Client (if needed)
Create `lib/api/{resource}.ts`:
```typescript
const API_URL = process.env.EXPO_PUBLIC_API_URL

export const {resource}Api = {
  list: async () => {
    const res = await fetch(`${API_URL}/{resource}`)
    if (!res.ok) throw new Error('Failed to fetch')
    return res.json()
  },

  get: async (id: string) => {
    const res = await fetch(`${API_URL}/{resource}/${id}`)
    if (!res.ok) throw new Error('Failed to fetch')
    return res.json()
  },

  create: async (data: Create{Resource}Input) => {
    const res = await fetch(`${API_URL}/{resource}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to create')
    return res.json()
  },
}
```

### 4. Create Types (if needed)
Create `types/{resource}.ts`:
```typescript
export interface {Resource} {
  id: string
  title: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface Create{Resource}Input {
  title: string
  description?: string
}
```

### 5. Update Navigation (if in tabs)
If adding to tab navigation, update `app/(tabs)/_layout.tsx`:
```typescript
<Tabs.Screen
  name="{route}"
  options={{
    title: '{Title}',
  }}
/>
```

### 6. Validation
Run validation gates:
```bash
npm run type-check  # Must pass
npm run lint        # Must pass
```

Test on both platforms:
```bash
npm run ios       # Test on iOS
npm run android   # Test on Android
```

## Additional Considerations

Ask the user if they need:
- **Loading skeleton** - Show skeleton instead of spinner
- **Pull to refresh** - Already included in List template
- **Infinite scroll** - Use useInfiniteQuery
- **Search/filter** - Add search input with debounce
- **Empty state** - Already included
- **Error boundary** - Wrap screen in error boundary

## Safe Area
For screens without header, add safe area:
```typescript
import { SafeAreaView } from 'react-native-safe-area-context'

<SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
  {/* Content */}
</SafeAreaView>
```

## Output

Confirm creation:
- ✅ Screen file created at `app/{path}`
- ✅ API client created (if needed)
- ✅ Types defined (if needed)
- ✅ Navigation updated (if tabs)
- ✅ All imports correct
- ✅ Validation passed
- 📱 Ready to test on iOS and Android
