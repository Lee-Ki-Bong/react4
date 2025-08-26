import { Link, Outlet } from 'react-router'
import { ModeToggle } from './components/DarkModeToggle'
import { HeaderUser } from './widgets/HeaderUser'

const RootLayout = () => {
  return (
    <div className='root-container grid grid-cols-[200px_1fr]'>
      <div className='item item-1 h-screen'>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to='/'>Home</Link>
          <Link to='/dashboard'>Dashboard</Link>
        </nav>
      </div>
      <div className='item item-2 grid grid-rows-[80px_1fr]'>
        <div className='item item-3 flex-center'>
          <ModeToggle />
          <header style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
            {/* 로그인 영역: 비로그인→LoginForm, 로그인→이메일/Logout 버튼 */}
            <HeaderUser />
          </header>
        </div>
        <div className='item item-4'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default RootLayout
