import { Outlet } from 'react-router-dom'
import { Sidebar } from '../components/navigation/Sidebar.jsx'
import { ToastRegion } from '../components/navigation/ToastRegion.jsx'

export function DashboardLayout({ role, items }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar items={items} label={`${role} workspace`} />
      <div className="min-w-0"><Outlet /></div>
      <ToastRegion />
    </div>
  )
}
