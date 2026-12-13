import { AuthProvider } from '../store/authStore.jsx'
import { UiProvider } from '../store/uiStore.jsx'
import { DemoProvider } from '../store/demoStore.jsx'

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <UiProvider>
        <DemoProvider>{children}</DemoProvider>
      </UiProvider>
    </AuthProvider>
  )
}
