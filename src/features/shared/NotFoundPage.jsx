import { Link } from 'react-router-dom'
import { ErrorState } from '../../components/ui/ErrorState.jsx'

export function NotFoundPage({ unauthorized = false }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background p-6">
      <ErrorState
        title={unauthorized ? 'Access unavailable' : 'Page not found'}
        message={unauthorized ? 'This account does not have permission to open the requested workspace.' : 'The requested KAIROS route does not exist.'}
        action={<Link to="/" className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-deep">Return to KAIROS</Link>}
      />
    </main>
  )
}
