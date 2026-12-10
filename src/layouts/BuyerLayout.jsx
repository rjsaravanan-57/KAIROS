import { LayoutDashboard, Compass, Store, FileText, MessageSquare, Package, Users, BarChart3 } from 'lucide-react'
import { DashboardLayout } from './DashboardLayout.jsx'
import { useAuth } from '../store/authStore.jsx'

const items = [
  { to: '/buyer/dashboard', label: 'Buyer dashboard', icon: LayoutDashboard },
  { to: '/buyer/discover', label: 'Discover crops', icon: Compass },
  { to: '/buyer/marketplace', label: 'Marketplace', icon: Store },
  { to: '/buyer/requests', label: 'Purchase requests', icon: FileText },
  { to: '/buyer/negotiations', label: 'Negotiations', icon: MessageSquare },
  { to: '/buyer/orders', label: 'Orders', icon: Package },
  { to: '/buyer/suppliers', label: 'Suppliers', icon: Users },
  { to: '/buyer/analytics', label: 'Analytics', icon: BarChart3 },
]

export function BuyerLayout() {
  const { user } = useAuth()
  return <DashboardLayout role="Buyer" title="Buyer workspace" items={items} userName={user?.name} />
}
