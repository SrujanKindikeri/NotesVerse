import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import type { AuthTokens, User } from '@/types/auth'
import { TOKEN_KEYS } from '@/utils/constants'

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  isLoading: boolean

  setUser: (user: User | null) => void
  setTokens: (tokens: AuthTokens | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,

        setUser: (user) => set({ user, isAuthenticated: !!user }),

        setTokens: (tokens) => {
          if (tokens) {
            localStorage.setItem(TOKEN_KEYS.ACCESS, tokens.access)
            localStorage.setItem(TOKEN_KEYS.REFRESH, tokens.refresh)
          } else {
            localStorage.removeItem(TOKEN_KEYS.ACCESS)
            localStorage.removeItem(TOKEN_KEYS.REFRESH)
          }
          set({ tokens })
        },

        setLoading: (isLoading) => set({ isLoading }),

        logout: () => {
          localStorage.removeItem(TOKEN_KEYS.ACCESS)
          localStorage.removeItem(TOKEN_KEYS.REFRESH)
          set({ user: null, tokens: null, isAuthenticated: false })
        },
      }),
      {
        name: 'noteverse-auth',
        partialize: (state) => ({
          user: state.user,
          tokens: state.tokens,
          isAuthenticated: state.isAuthenticated,
        }),
      },
    ),
    { name: 'AuthStore' },
  ),
)
