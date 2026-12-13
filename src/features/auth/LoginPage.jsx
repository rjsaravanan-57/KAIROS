import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Sprout, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../store/authStore.jsx'
import { useDemoStore } from '../../store/demoStore.jsx'
import { useUi } from '../../store/uiStore.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { ScrollReveal } from '../../components/motion/ScrollReveal.jsx'

export function LoginPage() {
  const { loginWithDevelopmentSession } = useAuth()
  const { data } = useDemoStore()
  const { notify } = useUi()
  const navigate = useNavigate()
  const location = useLocation()

  const start = (role) => {
    loginWithDevelopmentSession(role)
    const target = location.state?.from?.pathname
    navigate(target && target.startsWith(`/${role}`) ? target : `/${role}/dashboard`, { replace: true })
  }

  const signInWithCredentials = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const identifier = form.elements.identifier.value.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)
    const isPhone = identifier.replace(/\D/g, '').length >= 10
    if (!isEmail && !isPhone) {
      form.elements.identifier.setCustomValidity('Enter a valid email address or phone number.')
      form.elements.identifier.reportValidity()
      form.elements.identifier.addEventListener('input', () => form.elements.identifier.setCustomValidity(''), { once: true })
      return
    }

    const role = form.elements.role.value
    const profile = data.authFlow.registration || {}
    loginWithDevelopmentSession(role, profile)
    notify('Demo sign-in complete. No credentials were sent to a server.', 'success')
    navigate(`/${role}/dashboard`, { replace: true })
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
          <details className="mt-5 border-t border-border-subtle pt-4">
            <summary className="cursor-pointer text-sm font-semibold text-primary">Sign in with email or phone</summary>
            <form className="mt-4 grid gap-3" onSubmit={signInWithCredentials}>
              <label className="grid gap-1 text-sm font-medium text-text-primary" htmlFor="demo-identifier">
                Email or phone
                <input id="demo-identifier" name="identifier" type="text" autoComplete="username" required className="h-11 rounded-sm border border-border-subtle bg-background px-3 text-sm" />
              </label>
              <label className="grid gap-1 text-sm font-medium text-text-primary" htmlFor="demo-password">
                Password
                <input id="demo-password" name="password" type="password" autoComplete="current-password" minLength={8} required className="h-11 rounded-sm border border-border-subtle bg-background px-3 text-sm" />
              </label>
              <label className="grid gap-1 text-sm font-medium text-text-primary" htmlFor="demo-role">
                Workspace
                <select id="demo-role" name="role" required className="h-11 rounded-sm border border-border-subtle bg-background px-3 text-sm">
                  <option value="farmer">Farmer</option>
                  <option value="buyer">Buyer</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
              <Button type="submit">Continue</Button>
              <Link to="/auth/forgot-password" className="text-center text-sm font-semibold text-primary hover:underline">Forgot password?</Link>
              <p className="text-xs leading-5 text-text-muted">Demo-only sign-in validates the form and opens a development workspace; it does not authenticate with a backend.</p>
            </form>
          </details>
        </Card>
      </ScrollReveal>
    </main>
  )
}
