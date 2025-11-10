# PRP: Screen - [Screen Name]

## Goal
Create [Screen Name] screen that allows users to [main purpose].

## Why
[User value and business impact of this screen]

## Screen Specification

### Route
- **Path:** `app/[route-path].tsx` or `app/[route-path]/index.tsx`
- **Dynamic:** Yes/No (e.g., `app/feature/[id].tsx`)
- **Tab:** Yes/No (if part of tab navigation)

### Screen States
- [ ] Loading - Initial data fetch
- [ ] Success - Data loaded and displayed
- [ ] Error - Failed to load data
- [ ] Empty - No data available
- [ ] Refreshing - Pull-to-refresh active

### User Actions
- [ ] [Action 1] - [Expected behavior]
- [ ] [Action 2] - [Expected behavior]
- [ ] Pull to refresh
- [ ] Navigate to [other screen]

## Implementation

### Basic Screen Structure
```typescript
// app/[route-path]/index.tsx
import { View, Text, ScrollView, RefreshControl } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { Loading } from '@/components/ui/loading'
import { EmptyState } from '@/components/ui/empty-state'

export default function [ScreenName]Screen() {
  const { data, isLoading, error, refetch, isRefreshing } = useQuery({
    queryKey: ['screen-data'],
    queryFn: () => api.getData()
  })

  if (isLoading) {
    return <Loading message="Loading..." />
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-destructive">Error: {error.message}</Text>
      </View>
    )
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="No Data"
        description="There's nothing here yet"
      />
    )
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={refetch} />
      }
    >
      {/* Screen content */}
    </ScrollView>
  )
}
```

### List Screen with FlatList
```typescript
import { FlatList, View } from 'react-native'

export default function ListScreen() {
  const { data, isLoading } = useQuery({
    queryKey: ['items'],
    queryFn: () => api.items.list()
  })

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={data}
        renderItem={({ item }) => <ItemCard item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4"
        ItemSeparatorComponent={() => <View className="h-3" />}
        ListEmptyComponent={<EmptyState title="No items" />}
      />
    </View>
  )
}
```

### Detail Screen with Dynamic Route
```typescript
// app/feature/[id].tsx
import { useLocalSearchParams, router } from 'expo-router'

export default function FeatureDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['feature', id],
    queryFn: () => api.features.get(id!)
  })

  if (isLoading) return <Loading />

  return (
    <ScrollView className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">
        {data.name}
      </Text>
      {/* Detail content */}
    </ScrollView>
  )
}
```

### Form Screen
```typescript
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function CreateScreen() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema)
  })

  const mutation = useMutation({
    mutationFn: api.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
      router.back()
    }
  })

  return (
    <ScrollView className="flex-1 bg-background p-4">
      <Controller
        control={control}
        name="field"
        render={({ field }) => (
          <Input {...field} label="Field" />
        )}
      />
      <Button
        onPress={handleSubmit((data) => mutation.mutate(data))}
        loading={mutation.isPending}
      >
        Submit
      </Button>
    </ScrollView>
  )
}
```

## Navigation Setup

### Add to Stack
```typescript
// app/_layout.tsx
<Stack>
  <Stack.Screen name="[route]" options={{ title: '[Screen Title]' }} />
</Stack>
```

### Add to Tabs
```typescript
// app/(tabs)/_layout.tsx
<Tabs>
  <Tabs.Screen name="[route]" options={{ title: '[Tab Title]' }} />
</Tabs>
```

## Validation Checklist
- [ ] Screen renders without errors
- [ ] Loading state displays correctly
- [ ] Error state handles failures
- [ ] Empty state shows when no data
- [ ] Pull-to-refresh works
- [ ] Navigation works (back, forward)
- [ ] Forms validate input
- [ ] Mutations update data correctly
- [ ] Works on iOS and Android
- [ ] Safe area handled properly
- [ ] Keyboard dismisses correctly

## Definition of Done
- [ ] Screen file created
- [ ] All states implemented
- [ ] Navigation configured
- [ ] TypeScript compiles
- [ ] No lint warnings
- [ ] Tested on both platforms
