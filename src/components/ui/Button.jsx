export function Button({ variant = 'primary', className = '', children, ...props }) {
  const variants = {
    primary: 'bg-primary text-white shadow-[0_8px_18px_rgba(40,92,53,0.16)] hover:bg-primary-deep',
    secondary: 'border border-border-subtle bg-white text-text-primary hover:border-leaf-green hover:bg-soft-green',
    tertiary: 'text-primary hover:bg-soft-green',
  }
  return (
    <button
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,background-color,box-shadow] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
