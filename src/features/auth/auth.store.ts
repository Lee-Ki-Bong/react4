import { create } from 'zustand'
import { bindTokenStore } from './auth.interceptor'

type AuthState = {
  accessToken: string | null
  setAccessToken: (t: string | null) => void
  clear: () => void
}

export const useAuthStore = create<AuthState>(set => ({
  accessToken: null,
  setAccessToken: t => set({ accessToken: t }),
  clear: () => set({ accessToken: null }),
}))

bindTokenStore({
  getAccessToken: () => useAuthStore.getState().accessToken,
  setAccessToken: t => useAuthStore.getState().setAccessToken(t),
})
