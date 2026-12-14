import { NavLink, useNavigate } from 'react-router-dom'
import { ArrowLeftRight, LogOut } from 'lucide-react'
import { BrandMark } from '../ui/BrandMark.jsx'
import { useAuth } from '../../store/authStore.jsx'

export function Sidebar({ items, label }) {
  const navigate = useNavigate()
  const { role, loginWithDevelopmentSession, logout } = useAuth()
  const nextRole = role === 'farmer' ? 'buyer' : role === 'buyer' ? 'farmer' : null

  const switchWorkspace = () => {
    if (!nextRole) return
    loginWithDevelopmentSession(nextRole)
    window.location.assign(`/${nextRole}/dashboard`)
  }

  const signOut = () => {
    logout()
    navigate('/auth/login', { replace: true })
  }

  return (
    <header className="sticky top-3 z-40 mx-auto mt-3 w-[calc(100%-24px)] max-w-[1400px] rounded-full border border-white/80 bg-white/85 px-3 py-2 shadow-[0_12px_32px_rgba(24,59,42,0.12)] backdrop-blur-xl md:px-4">
      <div className="flex min-h-12 items-center gap-3 md:gap-5">
        <NavLink to="/" className="shrink-0 px-1">
            <BrandMark />
        </NavLink>
        <nav aria-label={label} className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(({ to, label: itemLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) => `flex h-10 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors md:px-3.5 md:text-sm ${isActive ? 'bg-soft-green text-primary' : 'text-text-secondary hover:bg-background hover:text-text-primary'}`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.8} />
              <span>{itemLabel}</span>
            </NavLink>
          ))}
        </nav>
        {nextRole && (
          <button
            type="button"
            onClick={switchWorkspace}
            aria-label={`Switch to ${nextRole} workspace`}
            title={`Switch to ${nextRole} workspace`}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-soft-green px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white md:text-sm"
          >
            <ArrowLeftRight className="h-4 w-4" strokeWidth={1.8} />
            <span>Switch to {nextRole}</span>
          </button>
        )}
        <button
          type="button"
          onClick={signOut}
          aria-label="Sign out"
          title="Sign out"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle bg-white px-3 py-2 text-xs font-semibold text-text-secondary transition-colors hover:border-earth-brown hover:text-earth-brown md:text-sm"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.8} />
          <span>Sign out</span>
        </button>
        <span className="hidden shrink-0 rounded-full bg-soft-gold px-3 py-2 text-xs font-semibold text-text-secondary md:inline-flex">{label}</span>
      </div>
    </header>
  )
}
