import { LayoutDashboard, Users, Sprout, ClipboardList, IndianRupee, ShieldCheck, AlertCircle, FileBarChart } from 'lucide-react'
import { DashboardLayout } from './DashboardLayout.jsx'
import { useAuth } from '../store/authStore.jsx'

const items = [
  { to: '/admin/dashboard', label: 'Admin overview', icon: LayoutDashboard },
  { to: '/admin/users', label: 'User management', icon: Users },
  { to: '/admin/crops', label: 'Crop management', icon: Sprout },
  { to: '/admin/listings', label: 'Listing management', icon: ClipboardList },
  { to: '/admin/transactions', label: 'Transactions', icon: IndianRupee },
  { to: '/admin/verification', label: 'User verification', icon: ShieldCheck },
  { to: '/admin/complaints', label: 'Complaints', icon: AlertCircle },
  { to: '/admin/reports', label: 'Reports', icon: FileBarChart },
]

export function AdminLayout() {
  const { user } = useAuth()
  return <DashboardLayout role="Admin" title="Admin workspace" items={items} userName={user?.name} />
}
