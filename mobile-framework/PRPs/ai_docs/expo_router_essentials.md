# Expo Router Essentials

## File-Based Routing

### Basic Routes
```
app/
  index.tsx          → / (home)
  about.tsx          → /about
  contact.tsx        → /contact
  feature/
    index.tsx        → /feature
    [id].tsx         → /feature/:id
    create.tsx       → /feature/create
```

### Dynamic Routes
```typescript
// app/feature/[id].tsx
import { useLocalSearchParams } from 'expo-router'

export default function FeatureDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  return <Text>Feature {id}</Text>
}
```

### Route Groups (Layout Only)
```
app/
  (tabs)/              ← Group, not in URL
    _layout.tsx        ← Tab navigator
    index.tsx          → /
    profile.tsx        → /profile
  (auth)/              ← Another group
    login.tsx          → /login
    register.tsx       → /register
```

### Layouts
```typescript
// app/_layout.tsx - Root layout
import { Stack } from 'expo-router'

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />
}

// app/(tabs)/_layout.tsx - Tab layout
import { Tabs } from 'expo-router'

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  )
}
```

## Navigation

### Imperative Navigation
```typescript
import { router } from 'expo-router'

// Push
router.push('/feature/123')

// Replace (no back)
router.replace('/login')

// Go back
router.back()

// With params
router.push({
  pathname: '/feature/[id]',
  params: { id: '123', tab: 'details' }
})
```

### Link Component
```typescript
import { Link } from 'expo-router'

<Link href="/feature/123">View Feature</Link>

<Link href={{ pathname: '/feature/[id]', params: { id: '123' } }}>
  View Feature
</Link>
```

## Screen Options
```typescript
// Static options
export default function Screen() {
  return <View />
}
Screen.options = {
  title: 'Custom Title',
  headerShown: true
}

// Dynamic options with useNavigation
import { useNavigation } from 'expo-router'
import { useLayoutEffect } from 'react'

export default function Screen() {
  const navigation = useNavigation()

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Dynamic Title' })
  }, [navigation])

  return <View />
}
```

## Query Parameters
```typescript
// Reading params
const { id, tab } = useLocalSearchParams<{ id: string; tab?: string }>()

// Setting params
router.setParams({ tab: 'overview' })
```

## Deep Linking
```typescript
// app.json
{
  "expo": {
    "scheme": "myapp",
    "web": {
      "bundler": "metro"
    }
  }
}

// Opens: myapp://feature/123
// Maps to: app/feature/[id].tsx
```

## Common Patterns

### Authenticated Routes
```typescript
// app/(app)/_layout.tsx
import { Redirect } from 'expo-router'
import { useAuth } from '@/hooks/use-auth'

export default function AppLayout() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Redirect href="/login" />
  }

  return <Stack />
}
```

### Modal Routes
```typescript
// app/_layout.tsx
<Stack>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
</Stack>

// Navigate to modal
router.push('/modal')
```

### Nested Navigation
```
app/
  (tabs)/
    _layout.tsx        ← Tabs
    index.tsx
    features/
      _layout.tsx      ← Stack within tab
      index.tsx
      [id].tsx
```
