import { Outlet, NavLink } from 'react-router-dom'
import { BrandMark } from '../components/ui/BrandMark.jsx'

export function PublicLayout() {
  const links = [
    ['/', 'Home'],
    ['/features', 'Features'],
    ['/market-insights', 'Market insights'],
    ['/how-it-works', 'How it works'],
    ['/about', 'About'],
  ]
  return (
    <div className="min-h-screen overflow-x-hidden text-text-primary">
      <header className="sticky top-3 z-50 mx-auto w-[calc(100%-24px)] max-w-[1320px] px-1">
        <div className="flex min-h-[68px] items-center gap-3 rounded-full border border-white/80 bg-white/80 px-3 shadow-[0_12px_32px_rgba(24,59,42,0.12)] backdrop-blur-xl md:gap-5 md:px-5">
          <NavLink to="/" aria-label="KAIROS home" className="shrink-0"><BrandMark /></NavLink>
          <nav className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Primary">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `shrink-0 rounded-pill px-3 py-2 text-xs font-semibold transition-colors md:px-3.5 md:text-sm ${isActive ? 'bg-soft-green text-primary' : 'text-text-secondary hover:bg-background hover:text-primary'}`}>{label}</NavLink>
            ))}
          </nav>
          <NavLink to="/auth/login" className="shrink-0 rounded-pill bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-deep md:px-5 md:text-sm">Sign in</NavLink>
        </div>
      </header>
      <div><Outlet /></div>
    </div>
  )
}
