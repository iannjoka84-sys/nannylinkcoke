import Link from 'next/link'

export function Pagination({ page, pages, params, base }: { page: number; pages: number; params: Record<string, string>; base: string }) {
  if (pages <= 1) return null
  const href = (p: number) => `${base}?${new URLSearchParams({ ...params, page: String(p) })}`
  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <Link key={p} href={href(p)} aria-current={p === page ? 'page' : undefined}
          className={`grid size-9 place-items-center rounded-full text-sm font-semibold ${p === page ? 'bg-navy-900 text-white' : 'hover:bg-mist'}`}>
          {p}
        </Link>
      ))}
    </nav>
  )
}
