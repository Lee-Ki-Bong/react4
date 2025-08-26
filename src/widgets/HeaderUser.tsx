import {
  useGuestMutation,
  useLoginMutation,
  useLogoutMutation,
  useSessionQuery,
} from '@/features/auth/auth.queries'

export function HeaderUser() {
  const { data, isPending, error } = useSessionQuery()
  console.log(data, isPending, error)
  if (isPending) return <span>Loading...</span>
  if (error)
    return (
      <>
        <LoginForm /> <GuestButton />
      </>
    )
  return (
    <div>
      <span>{data.user.email}</span>
      <LogoutButton />
    </div>
  )
}

function LoginForm() {
  const login = useLoginMutation()
  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        login.mutate({ email: String(f.get('email')), password: String(f.get('password')) })
      }}
    >
      <input name='email' />
      <input name='password' type='password' />
      <button disabled={login.isPending}>Login</button>
    </form>
  )
}

function LogoutButton() {
  const logout = useLogoutMutation()
  return (
    <button onClick={() => logout.mutate()} disabled={logout.isPending}>
      Logout
    </button>
  )
}

export function GuestButton() {
  const guest = useGuestMutation()
  return (
    <button onClick={() => guest.mutate()} disabled={guest.isPending}>
      Guest
    </button>
  )
}
