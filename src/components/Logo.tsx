import Link from 'next/link'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="NannyLink Kenya home">
      <svg viewBox="0 0 40 40" className="size-9 transition-transform duration-300 group-hover:rotate-[-6deg]" aria-hidden="true">
        <rect width="40" height="40" rx="12" className={light ? 'fill-white' : 'fill-navy-900'} />
        <path d="M11 27V13l9 10V13" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={light ? 'stroke-navy-900' : 'stroke-white'} />
        <path d="M24 19.5a4.5 4.5 0 1 1 0 7.5" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-teal-500" />
      </svg>
      <span className={`font-display text-[1.15rem] leading-none font-semibold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
        NannyLink<span className="text-teal-500"> Kenya</span>
      </span>
    </Link>
  )
}
