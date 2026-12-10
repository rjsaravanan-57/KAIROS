import { Component } from 'react'
import { ErrorState } from './ui/ErrorState.jsx'

export class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) {
      return (
        <main className="grid min-h-screen place-items-center bg-background p-6">
          <ErrorState title="Something went wrong" message="Refresh the page to restart the KAIROS workspace." action={<button className="rounded-[10px] bg-primary px-5 py-3 text-sm font-semibold text-white" onClick={() => window.location.reload()}>Reload application</button>} />
        </main>
      )
    }
    return this.props.children
  }
}
