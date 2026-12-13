import { RouterProvider } from 'react-router-dom'
import { AppProviders } from './app/providers.jsx'
import { router } from './app/router.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { ToastRegion } from './components/navigation/ToastRegion.jsx'

export default function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <>
          <RouterProvider router={router} />
          <ToastRegion />
        </>
      </AppProviders>
    </ErrorBoundary>
  )
}
