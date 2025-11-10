---
description: Load essential mobile framework context before starting work
---

You are priming context for the Mobile Framework (React Native + Expo).

## Framework Overview

**Type:** React Native + Expo mobile application framework
**Routing:** Expo Router (file-based)
**Styling:** NativeWind (Tailwind CSS for React Native)
**State:** Zustand (local) + TanStack Query (server)
**Forms:** react-hook-form + zod

## Core Architecture

### Ports & Adapters
- `ports/` - Interface definitions
- `adapters/` - Implementations (noop, expo-*, production)
- `lib/` - Factories with environment-driven selection

### Key Directories
```
app/              # Expo Router screens
components/ui/    # Reusable UI components
stores/           # Zustand stores
lib/              # Core utilities & adapters
PRPs/             # Templates & documentation
```

## Essential Files to Read

Read these files to understand the framework:

1. **CLAUDE.md** - AI instructions and rules
2. **README.md** - Framework overview
3. **PRPs/templates/prp_base_expo.md** - Feature development template
4. **PRPs/ai_docs/expo_router_essentials.md** - Routing patterns
5. **PRPs/ai_docs/nativewind_essentials.md** - Styling guide

## Development Rules

### TypeScript & Linting
```bash
npm run type-check  # Must pass (0 errors)
npm run lint        # Must pass (0 warnings)
```

### Styling
- ✅ Always use `className` prop (NativeWind)
- ❌ Never use `StyleSheet.create`
- ✅ Use design tokens: `bg-background`, `text-foreground`, etc.

### Performance
- ✅ Use `FlatList` for lists (not map in ScrollView)
- ✅ Memoize expensive components with `React.memo`
- ✅ Use `useCallback` for callbacks
- ✅ Use `useMemo` for computations

### Mobile-Specific
- Check safe area handling
- Handle keyboard properly
- Consider both iOS and Android
- Test touch targets (min 44x44)

## Available Commands

- `/expo-component-create` - Create UI component
- `/expo-screen-create` - Create screen with routing
- `/smart-commit` - AI-generated commits
- `/create-pr` - Create pull request

## Quick Reference

### Create Component
```typescript
import { cva } from 'class-variance-authority'
const variants = cva('base-classes', { variants: {...} })
```

### Create Screen
```typescript
// app/feature/[id].tsx
export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { data } = useQuery({ queryKey: ['item', id], ...})
  return <View className="flex-1 bg-background">{/*...*/}</View>
}
```

### Navigation
```typescript
import { router } from 'expo-router'
router.push('/path')
router.back()
```

### Data Fetching
```typescript
const { data, isLoading } = useQuery({
  queryKey: ['items'],
  queryFn: () => api.items.list()
})
```

## Context Loaded

Confirm that you've loaded the framework context and are ready to:
- Create components using NativeWind
- Create screens using Expo Router
- Manage state with Zustand + TanStack Query
- Follow mobile-first best practices
- Validate with type-check and lint
