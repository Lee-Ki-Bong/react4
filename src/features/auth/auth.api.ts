import { api } from '@/shared/api/api.method'
import { useAuthStore } from './auth.store'
import type { Session } from './auth.types'

export const login = async (email: string, password: string) => {
  // 서버 전략 예시: 로그인 성공 시 accessToken(JSON), refreshToken은 쿠키(HTTP‑only)
  const { accessToken } = await api.post<{ accessToken: string }>('/auth/login', {
    email,
    password,
  })
  useAuthStore.getState().setAccessToken(accessToken)
}

export const guest = async () => {
  try {
    await api.post('/auth/guest', {})
    const ok = await silentRefresh() // 쿠키 기반으로 accessToken 재발급 시도
    if (!ok) useAuthStore.getState().setAccessToken(null)
  } catch (e) {
    useAuthStore.getState().setAccessToken(null)
    throw e
  }
}

export const logout = async () => {
  try {
    await api.post('/auth/logout', {})
  } catch (e) {
    console.error(e)
  }
  useAuthStore.getState().setAccessToken(null)
}

export const silentRefresh = async () => {
  // 쿠키 기반이라면 바디 없이 호출 가능
  try {
    const { accessToken } = await api.post<{ accessToken: string }>('/auth/refresh')
    useAuthStore.getState().setAccessToken(accessToken)
    return true
  } catch {
    useAuthStore.getState().setAccessToken(null)
    return false
  }
}

export const getSession = async (): Promise<Session> => {
  return await api.get('/auth/session')
}
