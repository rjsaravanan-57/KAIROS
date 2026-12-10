import { Card } from '../../components/ui/Card.jsx'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, Sprout } from 'lucide-react'
import { ScrollReveal } from '../../components/motion/ScrollReveal.jsx'
import { StitchScreen } from '../shared/StitchScreen.jsx'
import { resolveStitchScreen } from '../shared/stitchRoutes.js'

export function AuthFoundationPage({ title, message }) {
  const { pathname, search } = useLocation()
  const screenId = resolveStitchScreen(pathname, search)
  if (screenId) {
    return <StitchScreen
      screenId={screenId}
      title={title}
      areaOverride="auth"
      discloseDemoData={screenId === 'kairos_login' || screenId === 'kairos_user_verification'}
    />
  }

  return (
    <main className="grid min-h-[calc(100vh-100px)] place-items-center px-5 py-12">
      <ScrollReveal className="w-full max-w-[560px]">
        <Card className="border-white/80 bg-white/90 p-7 shadow-[0_20px_56px_rgba(40,92,53,0.1)] md:p-10">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-green text-primary"><Sprout className="h-5 w-5" /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">Account journey</p>
          <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-text-secondary">{message}</p>
          <Link to="/auth/login" className="mt-7 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-soft-green">
            <ArrowLeft className="h-4 w-4" /> Back to sign in
          </Link>
        </Card>
      </ScrollReveal>
    </main>
  )
}
