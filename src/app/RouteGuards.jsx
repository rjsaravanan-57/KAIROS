import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../store/authStore.jsx'

export function ProtectedRoute({ role }) {
  const { isAuthenticated, role: sessionRole } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/auth/login" replace state={{ from: location }} />
  if (role && sessionRole !== role) return <Navigate to="/403" replace />
  return <Outlet />
}

export function PublicOnlyRoute() {
  const { isAuthenticated, role } = useAuth()
  if (isAuthenticated) return <Navigate to={`/${role}/dashboard`} replace />
  return <Outlet />
}
