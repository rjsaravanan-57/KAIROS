import { LayoutDashboard, Sprout, BarChart3, Store, ClipboardList, Package, Truck, Mic } from 'lucide-react'
import { DashboardLayout } from './DashboardLayout.jsx'
import { useAuth } from '../store/authStore.jsx'

const items = [
  { to: '/farmer/dashboard', label: 'Farmer dashboard', icon: LayoutDashboard },
  { to: '/farmer/crops', label: 'My crops', icon: Sprout },
  { to: '/farmer/market/prices', label: 'Market prices', icon: BarChart3 },
  { to: '/farmer/marketplace', label: 'Marketplace', icon: Store },
  { to: '/farmer/listings', label: 'My listings', icon: ClipboardList },
  { to: '/farmer/orders', label: 'Orders', icon: Package },
  { to: '/farmer/logistics/demo', label: 'Logistics', icon: Truck },
  { to: '/farmer/voice-assistant', label: 'Voice assistant', icon: Mic },
]

export function FarmerLayout() {
  const { user } = useAuth()
  return <DashboardLayout role="Farmer" title="Farmer workspace" items={items} userName={user?.name} />
}
