export function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2 text-primary" aria-label="KAIROS">
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <rect width="30" height="30" rx="9" fill="currentColor" />
        <path d="M8.5 19.5C8.5 13.5 12.5 9.5 19.5 8.5C18.5 15.5 14.5 19.5 8.5 19.5Z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 19.5L14 14" stroke="#F5C542" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {!compact && <span className="font-headline text-[18px] font-bold tracking-tight">KAIROS</span>}
    </span>
  )
}
