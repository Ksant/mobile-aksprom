# React Native Performance Best Practices

## List Optimization

### Use FlatList for Long Lists
```typescript
// ✅ Good - Virtualized
<FlatList
  data={items}
  renderItem={({ item }) => <ItemCard item={item} />}
  keyExtractor={(item) => item.id}
  windowSize={10}  // Number of screens to render
  maxToRenderPerBatch={10}  // Batch size
  updateCellsBatchingPeriod={50}  // Batch interval
/>

// ❌ Bad - Renders all items
<ScrollView>
  {items.map(item => <ItemCard key={item.id} item={item} />)}
</ScrollView>
```

### Optimize renderItem
```typescript
// ✅ Good - Memoized component
const ItemCard = memo(({ item }: { item: Item }) => {
  return <View>...</View>
})

// ❌ Bad - Inline render
<FlatList
  renderItem={({ item }) => <View>...</View>}  // Re-created every render
/>
```

## Re-render Optimization

### React.memo
```typescript
export const ExpensiveComponent = memo(({ data }: Props) => {
  return <ComplexView data={data} />
})
```

### useCallback
```typescript
// ✅ Good - Stable reference
const handlePress = useCallback(() => {
  doSomething(id)
}, [id])

// ❌ Bad - New function every render
const handlePress = () => doSomething(id)
```

### useMemo
```typescript
// ✅ Good - Memoized computation
const filteredItems = useMemo(
  () => items.filter(item => item.active),
  [items]
)

// ❌ Bad - Computed every render
const filteredItems = items.filter(item => item.active)
```

## Image Optimization

### Use expo-image
```typescript
import { Image } from 'expo-image'

<Image
  source={{ uri: imageUrl }}
  contentFit="cover"
  transition={200}
  cachePolicy="memory-disk"  // Cache images
/>
```

### Lazy Load Images
```typescript
<Image
  source={{ uri: imageUrl }}
  placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
/>
```

## Navigation Performance

### Lazy Screen Loading
```typescript
// Load screen only when navigated to
const LazyScreen = lazy(() => import('./screens/HeavyScreen'))

<Stack.Screen name="heavy" component={LazyScreen} />
```

### Prefetch Data on Navigation
```typescript
const queryClient = useQueryClient()

const handleNavigate = (id: string) => {
  // Prefetch before navigation
  queryClient.prefetchQuery({
    queryKey: ['detail', id],
    queryFn: () => api.get(id)
  })
  router.push(`/detail/${id}`)
}
```

## State Management

### Split Global State
```typescript
// ✅ Good - Specific slices
const useThem Store = create((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme })
}))

const useUserStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user })
}))

// ❌ Bad - One massive store
const useAppStore = create((set) => ({
  theme: 'light',
  user: null,
  settings: {},
  // ... 50 more properties
}))
```

### Use Selectors
```typescript
// ✅ Good - Only re-renders when theme changes
const theme = useThemeStore((state) => state.theme)

// ❌ Bad - Re-renders on any store change
const { theme } = useThemeStore()
```

## Debounce & Throttle

### Search Input
```typescript
import { useDebounce } from '@/hooks/use-debounce'

function SearchScreen() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  const { data } = useQuery({
    queryKey: ['search', debouncedSearch],
    queryFn: () => api.search(debouncedSearch),
    enabled: debouncedSearch.length > 2
  })

  return (
    <TextInput
      value={search}
      onChangeText={setSearch}  // Updates immediately
      placeholder="Search..."
    />
  )
}
```

## Bundle Size

### Import Only What You Need
```typescript
// ✅ Good
import { format } from 'date-fns'

// ❌ Bad
import * as dateFns from 'date-fns'
```

### Use Tree-Shakeable Libraries
- lucide-react-native ✅
- @tanstack/react-query ✅
- zustand ✅

## Avoid Common Pitfalls

### Don't Block Main Thread
```typescript
// ❌ Bad - Blocks UI
const result = heavyComputation(largeData)

// ✅ Good - In background
const result = await scheduleTask(() => heavyComputation(largeData))
```

### Minimize Bridge Communication
```typescript
// ❌ Bad - Multiple setState calls
setName(data.name)
setEmail(data.email)
setAge(data.age)

// ✅ Good - Batch updates
setUser({ name: data.name, email: data.email, age: data.age })
```

### Remove Listeners
```typescript
useEffect(() => {
  const subscription = eventEmitter.on('event', handler)

  return () => {
    subscription.remove()  // Clean up
  }
}, [])
```

## Profiling

### Use React DevTools Profiler
```bash
npm install -g react-devtools
react-devtools
```

### Measure with Performance API
```typescript
import { PerformanceObserver, performance } from 'react-native-performance'

performance.mark('render-start')
// ... component logic
performance.mark('render-end')
performance.measure('render', 'render-start', 'render-end')
```

## Production Optimizations

### Enable Hermes Engine (Already enabled in Expo)
```json
// app.json
{
  "expo": {
    "jsEngine": "hermes"
  }
}
```

### Optimize Images at Build
- Use smaller formats (WebP)
- Resize to required dimensions
- Compress before upload

### Code Splitting
```typescript
// Split by route
const HeavyScreen = lazy(() => import('./HeavyScreen'))
```
