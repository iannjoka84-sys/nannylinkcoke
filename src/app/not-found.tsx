import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="eyebrow mb-2">404</p>
        <h1 className="font-display text-4xl font-semibold">We couldn’t find that page</h1>
        <p className="mt-3 text-navy-700/75">The profile or vacancy may have been removed.</p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href="/nannies" className="btn-primary">Find a Nanny</Link>
          <Link href="/jobs" className="btn-ghost">Find a Job</Link>
        </div>
      </div>
    </div>
  )
}
