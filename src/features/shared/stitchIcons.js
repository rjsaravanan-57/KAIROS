import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  BarChart3,
  Bell,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  FileBarChart,
  FileText,
  GitCompare,
  Handshake,
  IndianRupee,
  KeyRound,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  MapPin,
  MessageSquare,
  Mic,
  Package,
  Phone,
  PieChart,
  Plus,
  PlusCircle,
  Receipt,
  Save,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sprout,
  Store,
  Sun,
  TrendingUp,
  Truck,
  User,
  UserCheck,
  Users,
} from 'lucide-react'

const icons = {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  BarChart3,
  Bell,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  FileBarChart,
  FileText,
  GitCompare,
  Handshake,
  IndianRupee,
  KeyRound,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  MapPin,
  MessageSquare,
  Mic,
  Package,
  Phone,
  PieChart,
  Plus,
  PlusCircle,
  Receipt,
  Save,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sprout,
  Store,
  Sun,
  TrendingUp,
  Truck,
  User,
  UserCheck,
  Users,
}

function iconNameToComponent(name) {
  return name
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

function replaceLucideIcon(element) {
  const name = element.getAttribute('data-lucide')
  const Icon = name && icons[iconNameToComponent(name)]
  if (!Icon) {
    element.removeAttribute('data-lucide')
    element.setAttribute('aria-hidden', 'true')
    return
  }

  element.outerHTML = renderToStaticMarkup(createElement(Icon, {
    className: element.getAttribute('class') || 'h-5 w-5',
    width: 20,
    height: 20,
    strokeWidth: 1.8,
    'aria-hidden': true,
  }))
}

export function replaceLucideIcons(root) {
  root.querySelectorAll('[data-lucide]').forEach(replaceLucideIcon)
}
