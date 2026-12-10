export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-40 items-center justify-center text-sm text-text-secondary" role="status">
      <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-border-subtle border-t-primary" />
      {label}
    </div>
  )
}
