import type { Metadata } from 'next'
import Link from 'next/link'
import { JobCard } from '@/components/JobCard'
import { Pagination } from '@/components/Pagination'
import { searchJobs } from '@/lib/access'
import { CATEGORIES, COUNTIES, EMPLOYMENT_TYPES } from '@/lib/fixtures'
import { flat, int, type SearchParams } from '@/lib/params'
import { canViewEmployers, getViewer } from '@/lib/viewer'

export const metadata: Metadata = { title: 'Find a Job', description: 'Nanny, babysitter, house manager and caregiver vacancies across Kenya.' }

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const p = flat(sp, ['county', 'category', 'type'])
  const viewer = await getViewer()
  const { results, total, page, pages } = searchJobs({ county: p.county, category: p.category, type: p.type, page: int(flat(sp, ['page']).page) }, viewer)

  return (
    <div className="container-x py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Find a Job</p>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">Household vacancies</h1>
          <p className="mt-2 text-navy-700/75">{total} open {total === 1 ? 'vacancy' : 'vacancies'} from families across Kenya.</p>
        </div>
        {!canViewEmployers(viewer) && <Link href="/pricing?for=job_seeker" className="btn-primary">Unlock vacancies</Link>}
      </header>

      <form className="card mb-8 grid gap-3 p-4 sm:grid-cols-[repeat(3,1fr)_auto]" aria-label="Filters">
        {[
          ['county', 'All counties', COUNTIES],
          ['category', 'All roles', CATEGORIES],
          ['type', 'Any employment type', EMPLOYMENT_TYPES],
        ].map(([name, any, opts]) => (
          <select key={name as string} name={name as string} defaultValue={p[name as string] ?? ''} className="field" aria-label={any as string}>
            <option value="">{any as string}</option>
            {(opts as string[]).map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
        <button className="btn-primary">Search jobs</button>
      </form>

      {results.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{results.map((j) => <JobCard key={j.id} j={j} />)}</div>
      ) : (
        <div className="card grid place-items-center gap-3 px-6 py-20 text-center">
          <p className="font-display text-xl font-semibold">No vacancies match those filters</p>
          <p className="max-w-sm text-sm text-navy-700/75">New jobs are posted daily. Try another county or role.</p>
          <Link href="/jobs" className="btn-ghost mt-2">Clear filters</Link>
        </div>
      )}
      <Pagination page={page} pages={pages} params={p} base="/jobs" />
    </div>
  )
}
