import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getSession, login, logout, guest, silentRefresh } from './auth.api'
import type { Session } from './auth.types'

export const useSessionQuery = (enabled = true) => {
  return useQuery<Session>({
    queryKey: ['auth', 'session'],
    queryFn: getSession,
    enabled,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    refetchOnWindowFocus: true,
    retry: (fails, err: any) => {
      const s = err?.response?.status
      if (s === 401) return false // 비로그인 상태면 재시도 불필요
      return fails < 2
    },
  })
}

export const useLoginMutation = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: { email: string; password: string }) => login(p.email, p.password),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['auth', 'session'] }),
  })
}

export const useGuestMutation = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => guest(),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['auth', 'session'] }),
  })
}

export const useLogoutMutation = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => logout(),
    onSettled: () => qc.removeQueries({ queryKey: ['auth', 'session'] }),
  })
}

/** (옵션) 주기적 리프레시. 보통은 응답 인터셉터로도 충분 */
export const useAutoRefreshQuery = (enabled = false, intervalMs = 14 * 60_000) => {
  return useQuery({
    queryKey: ['auth', 'auto-refresh'],
    queryFn: () => silentRefresh().then(() => true),
    enabled,
    refetchInterval: intervalMs,
    refetchIntervalInBackground: true,
    retry: false,
  })
}
