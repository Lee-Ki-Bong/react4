import { Outlet } from 'react-router'
import { ModeToggle } from './components/DarkModeToggle'

const RootLayout = () => {
  return (
    <div className='root-container grid grid-cols-[200px_1fr]'>
      <div className='item item-1 h-screen'>Sidebar</div>
      <div className='item item-2 grid grid-rows-[80px_1fr]'>
        <div className='item item-3 flex-center'>
          <ModeToggle />
        </div>
        <div className='item item-4'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default RootLayout
