import { useAuth } from '../store/authStore.jsx'

export function useRoleGuard(requiredRole) {
  const { isAuthenticated, role } = useAuth()
  return {
    allowed: isAuthenticated && role === requiredRole,
    isAuthenticated,
    role,
  }
}
