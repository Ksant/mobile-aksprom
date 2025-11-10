# PRP: [Feature Name]

## Goal
[Clear, specific description of what needs to be built - 2-3 sentences max]

## Why
[Business value and user impact - why this matters for mobile users]

## Requirements

### Functional Requirements
- [ ] [User-facing requirement 1]
- [ ] [User-facing requirement 2]
- [ ] [User-facing requirement 3]

### Technical Requirements
- [ ] Screen components for [specify screens]
- [ ] API integration for [data operations]
- [ ] Local state management with Zustand for [global state]
- [ ] Server state with TanStack Query for [API data]
- [ ] Background tasks for [heavy processing - if needed]
- [ ] Offline support for [specify data - if needed]
- [ ] Performance: [Target for UI responsiveness and data sync]

### UI/UX Requirements
- [ ] iOS and Android native feel
- [ ] Loading states for all async operations
- [ ] Error states with user-friendly messages
- [ ] Empty states where applicable
- [ ] Pull-to-refresh where applicable
- [ ] Proper keyboard handling for forms
- [ ] Haptic feedback for key interactions

## Context

### Expo Router Patterns
```typescript
// Screen Component (default)
// app/feature/index.tsx
import { View, Text, FlatList } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'

export default function FeatureScreen() {
  const { data, isLoading } = useQuery({
    queryKey: ['features'],
    queryFn: () => api.features.list()
  })

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={data}
        renderItem={({ item }) => <FeatureCard feature={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}

// Dynamic Route
// app/feature/[id].tsx
import { useLocalSearchParams } from 'expo-router'

export default function FeatureDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  const { data } = useQuery({
    queryKey: ['feature', id],
    queryFn: () => api.features.get(id)
  })

  return <FeatureDetail feature={data} />
}
```

### NativeWind Styling Patterns
```typescript
// Using Tailwind classes in React Native
import { View, Text, Pressable } from 'react-native'

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <View className="bg-card border border-border rounded-lg p-4 mb-3">
      <Text className="text-lg font-semibold text-foreground mb-2">
        {feature.name}
      </Text>
      <Text className="text-sm text-muted-foreground mb-4">
        {feature.description}
      </Text>
      <Pressable className="bg-primary px-4 py-2 rounded-md active:opacity-80">
        <Text className="text-primary-foreground font-medium text-center">
          View Details
        </Text>
      </Pressable>
    </View>
  )
}

// Design Tokens Available:
// Colors: background, foreground, primary, secondary, muted, accent, destructive, card
// Use className for all styling - no StyleSheet.create needed
```

### Zustand Store Pattern (Local State)
```typescript
// stores/feature-store.ts
import { create } from 'zustand'

interface FeatureState {
  // State
  selectedFeature: Feature | null
  filterMode: 'all' | 'active' | 'archived'

  // Actions
  setSelectedFeature: (feature: Feature | null) => void
  setFilterMode: (mode: 'all' | 'active' | 'archived') => void
  clearSelection: () => void
}

export const useFeatureStore = create<FeatureState>((set) => ({
  selectedFeature: null,
  filterMode: 'all',

  setSelectedFeature: (feature) => set({ selectedFeature: feature }),
  setFilterMode: (mode) => set({ filterMode: mode }),
  clearSelection: () => set({ selectedFeature: null }),
}))

// Usage in component
function FeatureList() {
  const { filterMode, setFilterMode } = useFeatureStore()
  // Component logic
}
```

### TanStack Query Pattern (Server State)
```typescript
// lib/api/features.ts
export const featuresApi = {
  list: async () => {
    const response = await fetch(`${API_URL}/features`)
    if (!response.ok) throw new Error('Failed to fetch features')
    return response.json()
  },

  get: async (id: string) => {
    const response = await fetch(`${API_URL}/features/${id}`)
    if (!response.ok) throw new Error('Failed to fetch feature')
    return response.json()
  },

  create: async (data: CreateFeatureInput) => {
    const response = await fetch(`${API_URL}/features`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to create feature')
    return response.json()
  },

  update: async (id: string, data: UpdateFeatureInput) => {
    const response = await fetch(`${API_URL}/features/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update feature')
    return response.json()
  },
}

// Using in component with mutations
import { useMutation, useQueryClient } from '@tanstack/react-query'

function CreateFeatureForm() {
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: featuresApi.create,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['features'] })
      router.back()
    },
  })

  const handleSubmit = (data: CreateFeatureInput) => {
    createMutation.mutate(data)
  }

  return (
    <View>
      {/* Form fields */}
      <Pressable
        onPress={() => handleSubmit(formData)}
        disabled={createMutation.isPending}
      >
        <Text>
          {createMutation.isPending ? 'Creating...' : 'Create Feature'}
        </Text>
      </Pressable>
    </View>
  )
}
```

### Form Handling Pattern
```typescript
// Using react-hook-form + zod
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { TextInput, View, Text } from 'react-native'

const featureSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  description: z.string().optional(),
})

type FeatureFormData = z.infer<typeof featureSchema>

export function FeatureForm({ onSubmit }: { onSubmit: (data: FeatureFormData) => void }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FeatureFormData>({
    resolver: zodResolver(featureSchema),
  })

  return (
    <View className="p-4">
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="mb-4">
            <Text className="text-sm font-medium text-foreground mb-2">Name</Text>
            <TextInput
              className="border border-input bg-background rounded-md px-3 py-2 text-foreground"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Enter name"
            />
            {errors.name && (
              <Text className="text-destructive text-sm mt-1">
                {errors.name.message}
              </Text>
            )}
          </View>
        )}
      />

      <Pressable
        onPress={handleSubmit(onSubmit)}
        className="bg-primary px-4 py-3 rounded-md"
      >
        <Text className="text-primary-foreground font-semibold text-center">
          Submit
        </Text>
      </Pressable>
    </View>
  )
}
```

### Navigation Patterns
```typescript
// Programmatic navigation
import { router } from 'expo-router'

// Navigate to screen
router.push('/feature/123')

// Navigate with params
router.push({
  pathname: '/feature/[id]',
  params: { id: '123' }
})

// Go back
router.back()

// Replace (no back)
router.replace('/home')

// Navigation in tabs
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router'

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="features" options={{ title: 'Features' }} />
    </Tabs>
  )
}
```

### Storage Adapter Usage
```typescript
// Using ports & adapters pattern
import { storage } from '@/lib/storage'

// Upload file
const result = await storage.upload({
  path: 'features/image.jpg',
  data: imageData,
  contentType: 'image/jpeg'
})

// Download file
const file = await storage.download({
  path: 'features/image.jpg'
})

// List files
const files = await storage.list({
  prefix: 'features/',
  limit: 50
})
```

### Notifications Adapter Usage
```typescript
// Using ports & adapters pattern
import { notifications } from '@/lib/notifications'

// Request permissions first
const { granted } = await notifications.requestPermissions()

if (granted) {
  // Send local notification
  await notifications.sendLocal({
    title: 'Feature Created',
    body: 'Your feature has been created successfully',
    data: { featureId: feature.id }
  })

  // Schedule notification
  await notifications.scheduleLocal({
    notification: {
      title: 'Reminder',
      body: 'Check your features'
    },
    trigger: { seconds: 3600 } // 1 hour
  })
}
```

## Implementation Blueprint

### Step 1: Create Types
```typescript
// types/feature.ts
export interface Feature {
  id: string
  name: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CreateFeatureInput {
  name: string
  description?: string
}

export interface UpdateFeatureInput {
  name?: string
  description?: string
}
```

### Step 2: Create API Client
```typescript
// lib/api/features.ts
// [Implementation shown above in Context]
```

### Step 3: Create Store (if needed)
```typescript
// stores/feature-store.ts
// [Implementation shown above in Context]
```

### Step 4: Create Screens
```typescript
// app/features/index.tsx - List screen
// app/features/[id].tsx - Detail screen
// app/features/create.tsx - Create screen
```

### Step 5: Create Components
```typescript
// components/features/feature-card.tsx
// components/features/feature-form.tsx
// components/features/feature-list.tsx
```

### Step 6: Add Navigation
```typescript
// Update app/(tabs)/_layout.tsx if adding to tabs
// Or create new stack in app/_layout.tsx
```

## Validation Checklist

### Before Completing
- [ ] `npm run type-check` → 0 errors
- [ ] `npm run lint` → 0 warnings
- [ ] All screens navigate correctly
- [ ] Loading states display properly
- [ ] Error states handle failures gracefully
- [ ] Forms validate input correctly
- [ ] Data fetches and mutations work
- [ ] Offline behavior is acceptable (if applicable)
- [ ] iOS tested (simulator or device)
- [ ] Android tested (simulator or device)

### Testing Scenarios
1. **Happy Path**: User completes main flow successfully
2. **Error Cases**: Network errors, validation errors
3. **Loading States**: Slow network simulation
4. **Empty States**: No data available
5. **Navigation**: Back button, deep links

## Performance Considerations

- [ ] List virtualization for long lists (FlatList)
- [ ] Image optimization (use expo-image)
- [ ] Debounce search inputs
- [ ] Memoize expensive computations (useMemo)
- [ ] Optimize re-renders (React.memo, useCallback)
- [ ] Consider pagination for large datasets
- [ ] Add pull-to-refresh for better UX

## Mobile-Specific Considerations

- [ ] Keyboard dismissal (Keyboard.dismiss())
- [ ] Safe area handling (SafeAreaView or padding)
- [ ] Haptic feedback for important actions
- [ ] Proper touch target sizes (min 44x44)
- [ ] Loading indicators for async operations
- [ ] Toast/snackbar for feedback messages
- [ ] Handle network state changes
- [ ] Consider battery impact for background tasks

## Troubleshooting Guide

### Common Issues

**TypeScript Errors:**
- Check that all types are imported
- Verify API response types match interfaces
- Ensure Zod schemas match TypeScript types

**Navigation Not Working:**
- Verify file structure matches Expo Router conventions
- Check that all screens export default function
- Ensure _layout.tsx files are properly configured

**Styling Issues:**
- Verify NativeWind classes are valid
- Check that global.css is imported in _layout.tsx
- Remember: use className, not style prop

**State Not Updating:**
- Check Zustand store actions are called correctly
- Verify TanStack Query mutations invalidate cache
- Ensure components are subscribed to store

**Form Validation Failing:**
- Verify Zod schema matches form fields
- Check that zodResolver is configured
- Ensure error messages are displayed

## Definition of Done

- [ ] All validation gates passed (type-check, lint)
- [ ] Feature works on iOS and Android
- [ ] Loading/error/empty states implemented
- [ ] Forms validate and submit correctly
- [ ] Navigation flows logically
- [ ] Code follows framework patterns
- [ ] No console errors or warnings
- [ ] Performance is acceptable (no jank)
- [ ] User feedback is clear and helpful

## Notes
[Add any additional context, decisions, or considerations here]
