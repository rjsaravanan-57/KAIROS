export function Card({ className = '', children, ...props }) {
  return (
    <section className={`rounded-2xl border border-border-subtle/90 bg-white/90 p-5 shadow-[0_12px_30px_rgba(40,92,53,0.055)] md:p-6 ${className}`} {...props}>
      {children}
    </section>
  )
}
