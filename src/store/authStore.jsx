import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const SESSION_KEY = 'kairos_dev_session'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY)) ?? null
    } catch {
      return null
    }
  })

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    isAuthenticated: Boolean(session?.accessToken),
    role: session?.user?.role ?? null,
    verificationStatus: session?.user?.verificationStatus ?? 'unverified',
    loginWithDevelopmentSession: (role = 'farmer', profile = {}) => {
      const devSession = {
        accessToken: 'development-session',
        user: {
          id: `dev-${role}`,
          name: profile?.name || (role === 'admin' ? 'Vikram Mehta' : role === 'buyer' ? 'Ananya Agro' : 'Rajesh Kumar'),
          email: profile?.email || '',
          phone: profile?.phone || '',
          role,
          verificationStatus: role === 'buyer' ? 'verified' : 'pending',
        },
      }
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(devSession))
      setSession(devSession)
    },
    logout: () => {
      sessionStorage.removeItem(SESSION_KEY)
      setSession(null)
    },
  }), [session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
