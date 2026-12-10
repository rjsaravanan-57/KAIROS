import { AuthProvider } from '../store/authStore.jsx'
import { UiProvider } from '../store/uiStore.jsx'

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <UiProvider>{children}</UiProvider>
    </AuthProvider>
  )
}
