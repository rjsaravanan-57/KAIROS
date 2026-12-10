export function EmptyState({ title = 'No results', message = 'No data is available yet.' }) {
  return (
    <section className="rounded-lg border border-dashed border-border-subtle bg-surface px-6 py-10 text-center">
      <h2 className="font-headline text-lg font-semibold text-text-primary">{title}</h2>
      <p className="mt-1 text-sm text-text-secondary">{message}</p>
    </section>
  )
}
