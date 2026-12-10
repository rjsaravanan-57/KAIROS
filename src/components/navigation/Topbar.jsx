import { Bell } from 'lucide-react'

export function Topbar({ title, userName, actions }) {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-4 px-4 pt-3 md:px-7">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">KAIROS workspace</p>
        <h1 className="mt-1 truncate font-headline text-xl font-bold tracking-tight text-text-primary md:text-2xl">{title}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-primary transition-colors hover:bg-soft-green" aria-label="Notifications">
          <Bell className="h-4 w-4" strokeWidth={1.8} />
        </button>
        {userName && <span className="hidden max-w-36 truncate rounded-full bg-white px-4 py-2 text-sm font-semibold text-text-primary md:inline">{userName}</span>}
      </div>
    </header>
  )
}
