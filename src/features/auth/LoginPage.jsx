import { useLocation, useNavigate } from 'react-router-dom'
import { Sprout, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../store/authStore.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { ScrollReveal } from '../../components/motion/ScrollReveal.jsx'

export function LoginPage() {
  const { loginWithDevelopmentSession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const start = (role) => {
    loginWithDevelopmentSession(role)
    const target = location.state?.from?.pathname
    navigate(target && target.startsWith(`/${role}`) ? target : `/${role}/dashboard`, { replace: true })
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-100px)] max-w-[1240px] items-center gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1fr_0.9fr] lg:px-14">
      <ScrollReveal className="relative hidden min-h-[520px] overflow-hidden rounded-[30px] bg-soft-green shadow-[0_24px_60px_rgba(40,92,53,0.14)] lg:block">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85"
          alt="Golden agricultural fields at sunset"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#173d25]/85 via-[#173d25]/10 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Rooted in the field</p>
          <h2 className="mt-3 max-w-md font-headline text-4xl font-bold leading-tight">Better market decisions start with better visibility.</h2>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm backdrop-blur-md">
            <ShieldCheck className="h-4 w-4" /> Farmer, buyer, and admin workspaces
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal className="mx-auto w-full max-w-[520px]" delay={0.08}>
        <Card className="w-full border-white/80 bg-white/90 p-6 shadow-[0_20px_56px_rgba(40,92,53,0.1)] md:p-9">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-green text-primary"><Sprout className="h-5 w-5" /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">Welcome to KAIROS</p>
          <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight">Sign in to your workspace</h1>
          <p className="mt-3 text-sm leading-6 text-text-secondary">Choose a development session to verify routing and role layouts. No backend authentication is active.</p>
          <div className="mt-7 grid gap-3">
            <Button onClick={() => start('farmer')}>Continue as farmer</Button>
            <Button variant="secondary" onClick={() => start('buyer')}>Continue as buyer</Button>
            <Button variant="tertiary" onClick={() => start('admin')}>Continue as administrator</Button>
          </div>
        </Card>
      </ScrollReveal>
    </main>
  )
}
