export function ErrorState({ title = 'Unable to load', message = 'Please try again.', action }) {
  return (
    <section className="rounded-lg border border-border-subtle bg-surface p-8 text-center">
      <h1 className="font-headline text-2xl font-bold text-text-primary">{title}</h1>
      <p className="mt-2 text-sm text-text-secondary">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </section>
  )
}
