import { create } from 'zustand'

/**
 * App Store
 * Global application state using Zustand
 */

interface User {
  id: string
  name: string
  email: string
}

interface AppState {
  // State
  user: User | null
  isAuthenticated: boolean
  theme: 'light' | 'dark'

  // Actions
  setUser: (user: User | null) => void
  logout: () => void
  toggleTheme: () => void
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  theme: 'light',

  // Actions
  setUser: (user: User | null) =>
    set({
      user,
      isAuthenticated: user !== null,
    }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
}))
