import { Outlet } from 'react-router-dom'
import { DebugLogPanel } from './DebugLogPanel'

export function Layout() {
  return (
    <>
      <Outlet />
      <DebugLogPanel />
    </>
  )
}
