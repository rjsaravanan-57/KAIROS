import { useLocation } from 'react-router-dom'
import { StitchScreen } from './StitchScreen.jsx'
import { resolveStitchScreen } from './stitchRoutes.js'

export function WorkspaceFoundationPage({ title }) {
  const { pathname, search } = useLocation()
  const screenId = resolveStitchScreen(pathname, search)
  const areaOverride = pathname.startsWith('/farmer/')
    ? 'farmer'
    : pathname.startsWith('/buyer/')
      ? 'buyer'
      : 'admin'

  if (!screenId) {
    return (
      <div className="mx-auto max-w-3xl p-8" role="alert">
        <h1 className="font-headline text-2xl font-bold text-text-primary">{title}</h1>
        <p className="mt-2 text-sm text-text-secondary">No approved Stitch screen is mapped to this route.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-4 md:px-8">
        <span className="inline-flex rounded-full border border-border-subtle bg-white/80 px-3 py-1.5 text-xs font-medium text-text-secondary">
          Illustrative demo data · not connected to live services
        </span>
      </div>
      <StitchScreen screenId={screenId} title={title} areaOverride={areaOverride} />
    </div>
  )
}
