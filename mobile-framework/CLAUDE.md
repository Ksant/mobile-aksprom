# Claude Code Instructions - Mobile Framework

This file provides guidance to Claude Code when working with this React Native + Expo mobile framework.

## 🛑 IRON RULES - NO EXCEPTIONS

### ✅ MANDATORY VALIDATION GATES
```bash
npm run type-check  # MUST: 0 errors
npm run lint        # MUST: 0 warnings
```

### 🚫 BANNED PHRASES
❌ "This is not critical"
❌ "90% done"
❌ "Can fix later"

### ✅ REQUIRED PHRASES
✅ "All errors fixed"
✅ "Validation gates passed"
✅ "VALIDATION COMPLETE"

## Project Overview

**Framework:** React Native + Expo mobile app framework
**Routing:** Expo Router (file-based)
**Styling:** NativeWind (Tailwind for RN)
**State:** Zustand (local) + TanStack Query (server)
**Forms:** react-hook-form + zod

## Architecture

### Ports & Adapters Pattern
- `ports/` - Interface definitions
- `adapters/` - Implementations (noop, expo-*, production)
- `lib/` - Factories (environment-driven selection)

**Usage:**
```typescript
import { storage } from '@/lib/storage'
import { notifications } from '@/lib/notifications'
```

### Directory Structure
```
app/              # Expo Router screens
components/       # React components
stores/           # Zustand stores
lib/              # Core utilities
ports/            # Adapter interfaces
adapters/         # Adapter implementations
PRPs/             # PRP templates & docs
```

## Development Rules

### File-Based Routing (Expo Router)
```
app/
  index.tsx          → /
  about.tsx          → /about
  features/
    index.tsx        → /features
    [id].tsx         → /features/:id
  (tabs)/            → Route group (not in URL)
    _layout.tsx      → Tab navigator
```

### Styling with NativeWind
```typescript
// ✅ Always use className
<View className="flex-1 bg-background p-4">
  <Text className="text-lg font-semibold text-foreground">
    Title
  </Text>
</View>

// ❌ Never use StyleSheet.create
const styles = StyleSheet.create({ ... })  // DON'T DO THIS
```

### State Management
```typescript
// Local state - Zustand
const { theme, toggleTheme } = useAppStore()

// Server state - TanStack Query
const { data, isLoading } = useQuery({
  queryKey: ['posts'],
  queryFn: () => api.posts.list()
})
```

### Forms
```typescript
// Always use react-hook-form + zod
const { control, handleSubmit } = useForm({
  resolver: zodResolver(schema)
})

<Controller
  control={control}
  name="field"
  render={({ field }) => <Input {...field} />}
/>
```

## Critical Patterns

### Screen Structure
```typescript
export default function Screen() {
  const { data, isLoading, error } = useQuery(...)

  if (isLoading) return <Loading />
  if (error) return <ErrorView error={error} />
  if (!data) return <EmptyState />

  return <View className="flex-1 bg-background">{/* Content */}</View>
}
```

### List Performance
```typescript
// ✅ Always use FlatList for lists
<FlatList
  data={items}
  renderItem={({ item }) => <ItemCard item={item} />}
  keyExtractor={(item) => item.id}
/>

// ❌ Never map in ScrollView
<ScrollView>
  {items.map(...)}  // DON'T DO THIS
</ScrollView>
```

### Component Memoization
```typescript
// Expensive components
export const ExpensiveComponent = memo(({ data }: Props) => {
  return <ComplexView data={data} />
})

// Callbacks
const handlePress = useCallback(() => {
  doSomething()
}, [dependencies])
```

## TypeScript Rules

- **Strict mode enabled** - No type: any
- **Use interfaces** for component props
- **Export types** from types/ directory
- **Zod schemas** must match TypeScript types

```typescript
// Define schema
const schema = z.object({
  name: z.string().min(1),
  email: z.string().email()
})

// Infer type
type FormData = z.infer<typeof schema>
```

## Mobile-Specific Considerations

### Safe Area
```typescript
import { SafeAreaView } from 'react-native-safe-area-context'

<SafeAreaView className="flex-1 bg-background">
  {/* Content */}
</SafeAreaView>
```

### Keyboard Handling
```typescript
import { KeyboardAvoidingView, Platform } from 'react-native'

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  className="flex-1"
>
  {/* Form */}
</KeyboardAvoidingView>
```

### Platform Differences
```typescript
import { Platform } from 'react-native'

const spacing = Platform.select({
  ios: 16,
  android: 12,
  default: 16
})
```

## API Integration

### API Client Pattern
```typescript
// lib/api/resource.ts
export const resourceApi = {
  list: async () => {
    const res = await fetch(`${API_URL}/resource`)
    if (!res.ok) throw new Error('Failed to fetch')
    return res.json()
  },

  get: async (id: string) => {
    const res = await fetch(`${API_URL}/resource/${id}`)
    if (!res.ok) throw new Error('Failed to fetch')
    return res.json()
  }
}
```

### Mutations
```typescript
const mutation = useMutation({
  mutationFn: api.resource.create,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['resources'] })
    router.back()
  }
})
```

## Performance Checklist

- [ ] Lists use FlatList (not map in ScrollView)
- [ ] Expensive components are memoized
- [ ] Callbacks use useCallback
- [ ] Heavy computations use useMemo
- [ ] Images use expo-image
- [ ] Search inputs are debounced
- [ ] No console.log in production

## Validation Workflow

### Before Every "Done"
```bash
# 1. Type check
npm run type-check  # Must be 0 errors

# 2. Lint
npm run lint        # Must be 0 warnings

# 3. Test on both platforms
npm run ios         # Test iOS
npm run android     # Test Android
```

### Code Quality Gates
1. **TypeScript:** 0 errors
2. **ESLint:** 0 warnings
3. **Navigation:** Works correctly
4. **States:** Loading/Error/Empty handled
5. **Performance:** No jank, smooth scrolling
6. **Platforms:** Works on iOS and Android

## PRP Templates

Located in `PRPs/templates/`:
- `prp_base_expo.md` - Full feature development
- `prp_component_expo.md` - UI component creation
- `prp_screen_expo.md` - Screen/page creation

## AI Documentation

Located in `PRPs/ai_docs/`:
- `expo_router_essentials.md` - Routing patterns
- `nativewind_essentials.md` - Styling guide
- `tanstack_query_patterns.md` - Data fetching
- `react_native_performance.md` - Optimization

## Common Mistakes to Avoid

### ❌ DON'T
```typescript
// Don't use StyleSheet.create
const styles = StyleSheet.create({...})

// Don't map arrays in ScrollView
<ScrollView>{items.map(...)}</ScrollView>

// Don't create functions in render
<Pressable onPress={() => doSomething()} />

// Don't use any type
const data: any = fetchData()
```

### ✅ DO
```typescript
// Use className
<View className="p-4 bg-background" />

// Use FlatList
<FlatList data={items} renderItem={...} />

// Use useCallback
const handlePress = useCallback(() => doSomething(), [])

// Use proper types
const data: DataType = fetchData()
```

## Environment Variables

All public env vars must have `EXPO_PUBLIC_` prefix:
```bash
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_PUBLIC_STORAGE_ADAPTER=noop
EXPO_PUBLIC_NOTIFICATIONS_ADAPTER=noop
```

## Testing

### Component Tests
```typescript
import { render, fireEvent } from '@testing-library/react-native'

describe('Component', () => {
  it('works', () => {
    const { getByText } = render(<Component />)
    expect(getByText('Text')).toBeTruthy()
  })
})
```

## Definition of Done

- [ ] TypeScript compiles (npm run type-check)
- [ ] Linting passes (npm run lint)
- [ ] Works on iOS
- [ ] Works on Android
- [ ] Loading states implemented
- [ ] Error states implemented
- [ ] Empty states implemented
- [ ] Navigation works correctly
- [ ] Forms validate correctly
- [ ] No console warnings
- [ ] Performance is smooth

## Package Manager

Always use `npm` (not yarn or pnpm).

## Remember

1. **Mobile-first thinking** - Touch targets, gestures, performance
2. **Platform differences** - iOS vs Android behaviors
3. **Network aware** - Handle offline, slow connections
4. **Battery conscious** - Avoid unnecessary work
5. **Keyboard aware** - Proper form handling

---

**VALIDATION COMPLETE** only when ALL gates pass.
