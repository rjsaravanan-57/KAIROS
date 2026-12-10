import { Link, useLocation } from 'react-router-dom'
import { Card } from '../../components/ui/Card.jsx'
import { ScrollReveal } from '../../components/motion/ScrollReveal.jsx'
import { StitchScreen } from '../shared/StitchScreen.jsx'
import { resolveStitchScreen } from '../shared/stitchRoutes.js'

export function FoundationPage({ title, description }) {
  const { pathname, search } = useLocation()
  const screenId = resolveStitchScreen(pathname, search)

  if (screenId) {
    return <StitchScreen
      screenId={screenId}
      title={title}
      discloseDemoData={screenId === 'kairos_market_insights'}
    />
  }

  if (pathname === '/privacy' || pathname === '/terms') {
    const policyName = pathname === '/privacy' ? 'Privacy policy' : 'Terms of service'
    return (
      <ScrollReveal className="mx-auto max-w-[1080px] px-5 py-12 md:px-8 md:py-16">
        <Card className="border-white/80 bg-white/90 p-7 shadow-[0_20px_56px_rgba(40,92,53,0.1)] md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">KAIROS · Legal information</p>
          <h1 className="mt-4 font-headline text-4xl font-bold tracking-tight text-text-primary md:text-5xl">{policyName}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-text-secondary">
            Approved {policyName.toLowerCase()} text was not included with the supplied screen designs or project materials.
            To avoid presenting unreviewed legal terms as policy, this page does not describe KAIROS data practices or
            account obligations.
          </p>
          <div className="mt-8 rounded-2xl border border-border-subtle bg-soft-green/60 p-5 md:p-6">
            <h2 className="font-headline text-xl font-bold">Need help in the meantime?</h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">Use the contact page to reach the KAIROS team.</p>
            <Link to="/contact" className="mt-4 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-deep">
              Contact KAIROS
            </Link>
          </div>
        </Card>
      </ScrollReveal>
    )
  }

  return (
    <ScrollReveal className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24 lg:px-14">
      <Card className="relative overflow-hidden border-white/80 bg-white/80 p-7 md:p-12">
        <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-soft-green/80 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">KAIROS · agricultural intelligence</p>
          <h1 className="mt-4 font-headline text-4xl font-bold tracking-tight text-text-primary md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary md:text-lg">{description}</p>
        </div>
      </Card>
    </ScrollReveal>
  )
}
