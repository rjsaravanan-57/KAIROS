import { NavLink } from 'react-router-dom'
import { BrandMark } from '../ui/BrandMark.jsx'

export function Sidebar({ items, label }) {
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
        <span className="hidden shrink-0 rounded-full bg-soft-gold px-3 py-2 text-xs font-semibold text-text-secondary md:inline-flex">{label}</span>
      </div>
    </header>
  )
}
