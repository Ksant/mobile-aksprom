# zustand-store-create [store-name] [features: "persist"|"devtools"|"immer"]

Create a type-safe Zustand store for client-side state management with optional middleware for persistence, devtools, and immutability.

## Process

1. **Create store file** in `lib/stores/[store-name].ts`:
   ```typescript
   import { create } from 'zustand'
   import { devtools, persist } from 'zustand/middleware'
   import { immer } from 'zustand/middleware/immer'
   
   // Define store interface
   interface StoreState {
     // State
     user: User | null
     isLoading: boolean
     error: string | null
     
     // Actions
     setUser: (user: User | null) => void
     setLoading: (loading: boolean) => void
     setError: (error: string | null) => void
     reset: () => void
   }
   
   // Initial state
   const initialState = {
     user: null,
     isLoading: false,
     error: null,
   }
   
   // Create store with middleware
   export const useStore = create<StoreState>()(
     devtools(
       persist(
         immer((set) => ({
           ...initialState,
           
           // Actions
           setUser: (user) =>
             set((state) => {
               state.user = user
             }),
             
           setLoading: (loading) =>
             set((state) => {
               state.isLoading = loading
             }),
             
           setError: (error) =>
             set((state) => {
               state.error = error
             }),
             
           reset: () => set(initialState),
         })),
         {
           name: 'store-name', // localStorage key
           partialize: (state) => ({ user: state.user }), // What to persist
         }
       ),
       {
         name: 'StoreName', // Redux devtools name
       }
     )
   )
   ```

2. **Create selectors** for performance:
   ```typescript
   // Selectors
   export const selectUser = (state: StoreState) => state.user
   export const selectIsLoading = (state: StoreState) => state.isLoading
   export const selectError = (state: StoreState) => state.error
   
   // Usage in components
   const user = useStore(selectUser)
   ```

3. **Create async actions**:
   ```typescript
   interface StoreState {
     // ... state
     fetchUser: (id: string) => Promise<void>
   }
   
   export const useStore = create<StoreState>()(
     // ... middleware
     (set, get) => ({
       // ... state and sync actions
       
       fetchUser: async (id) => {
         set({ isLoading: true, error: null })
         
         try {
           const response = await fetch(`/api/users/${id}`)
           const user = await response.json()
           
           set({ user, isLoading: false })
         } catch (error) {
           set({
             error: error instanceof Error ? error.message : 'Failed to fetch user',
             isLoading: false,
           })
         }
       },
     })
   )
   ```

4. **Create computed values**:
   ```typescript
   interface StoreState {
     // ... state
     get isAuthenticated(): boolean
     get displayName(): string
   }
   
   export const useStore = create<StoreState>()(
     // ... middleware
     (set, get) => ({
       // ... state and actions
       
       get isAuthenticated() {
         return !!get().user
       },
       
       get displayName() {
         const user = get().user
         return user ? `${user.firstName} ${user.lastName}` : 'Guest'
       },
     })
   )
   ```

5. **Create hooks for common patterns**:
   ```typescript
   // Hook for auth state
   export function useAuth() {
     const user = useStore(selectUser)
     const isLoading = useStore(selectIsLoading)
     const setUser = useStore((state) => state.setUser)
     const reset = useStore((state) => state.reset)
     
     const logout = useCallback(() => {
       setUser(null)
       reset()
       // Additional logout logic
     }, [setUser, reset])
     
     return {
       user,
       isLoading,
       isAuthenticated: !!user,
       logout,
     }
   }
   ```

6. **TypeScript patterns**:
   ```typescript
   // Slice pattern for large stores
   interface AuthSlice {
     user: User | null
     setUser: (user: User | null) => void
   }
   
   interface UISlice {
     theme: 'light' | 'dark'
     setTheme: (theme: 'light' | 'dark') => void
   }
   
   const createAuthSlice = (set: any): AuthSlice => ({
     user: null,
     setUser: (user) => set({ user }),
   })
   
   const createUISlice = (set: any): UISlice => ({
     theme: 'light',
     setTheme: (theme) => set({ theme }),
   })
   
   export const useStore = create<AuthSlice & UISlice>()(
     (set) => ({
       ...createAuthSlice(set),
       ...createUISlice(set),
     })
   )
   ```

## Features

- **persist**: Saves state to localStorage
- **devtools**: Integrates with Redux DevTools
- **immer**: Enables direct state mutations

## Examples

- `/zustand-store-create auth persist,devtools` - Auth store with persistence
- `/zustand-store-create ui immer` - UI store with immer
- `/zustand-store-create app persist,devtools,immer` - Full-featured store

## Best Practices

1. Keep stores focused (auth, ui, app data)
2. Use selectors to prevent unnecessary re-renders
3. Avoid storing derived state
4. Reset stores on logout
5. Use TypeScript for type safety

## Testing

```typescript
import { renderHook, act } from '@testing-library/react'
import { useStore } from '@/lib/stores/store-name'

describe('Store', () => {
  beforeEach(() => {
    useStore.setState(initialState)
  })
  
  it('updates user', () => {
    const { result } = renderHook(() => useStore())
    
    act(() => {
      result.current.setUser({ id: '1', name: 'Test' })
    })
    
    expect(result.current.user).toEqual({ id: '1', name: 'Test' })
  })
})
```