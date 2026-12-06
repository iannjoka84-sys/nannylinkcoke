import type { Metadata } from 'next'
import Link from 'next/link'
import { LockIcon } from '@/components/Icons'
import { NannyCard } from '@/components/NannyCard'
import { Pagination } from '@/components/Pagination'
import { searchNannies } from '@/lib/access'
import { CATEGORIES, COUNTIES, EMPLOYMENT_TYPES, SKILLS } from '@/lib/fixtures'
import { flat, int, type SearchParams } from '@/lib/params'
import { canViewNannies, getViewer } from '@/lib/viewer'

export const metadata: Metadata = { title: 'Find a Nanny', description: 'Search nannies, babysitters, house managers and caregivers across Kenya.' }

const KEYS = ['county', 'category', 'type', 'skill', 'minYears', 'maxSalary', 'available', 'sort']

export default async function NanniesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const p = flat(sp, KEYS)
  const viewer = await getViewer()
  const { results, total, page, pages } = searchNannies(
    {
      county: p.county,
      category: p.category,
      type: p.type,
      skill: p.skill,
      minYears: int(p.minYears),
      maxSalary: int(p.maxSalary),
      available: p.available === '1',
      sort: p.sort as 'recent' | 'experience' | 'salary' | undefined,
      page: int(flat(sp, ['page']).page),
    },
    viewer,
  )
  const unlocked = canViewNannies(viewer)

  return (
    <div className="container-x py-12">
      <header className="mb-8">
        <p className="eyebrow mb-2">Find a Nanny</p>
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Caregivers across Kenya</h1>
        <p className="mt-2 text-navy-700/75">Nannies, babysitters, house managers and caregivers — {total} matching {total === 1 ? 'profile' : 'profiles'}.</p>
      </header>

      {!unlocked && (
        <div className="mb-8 flex flex-col items-start gap-4 rounded-2xl bg-navy-900 p-5 text-white sm:flex-row sm:items-center">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-teal-500"><LockIcon /></span>
          <div className="flex-1">
            <p className="font-semibold">Profiles are locked</p>
            <p className="text-sm text-white/70">Subscribe with an employer plan to see names, photos, experience, salary and contact details.</p>
          </div>
          <Link href="/pricing?for=employer" className="btn-primary">Subscribe Now</Link>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <form className="card h-fit space-y-4 p-5 lg:sticky lg:top-24" aria-label="Filters">
          <Select name="county" label="County" value={p.county} options={COUNTIES} any="All counties" />
          <Select name="category" label="Role" value={p.category} options={CATEGORIES} any="All roles" />
          <Select name="type" label="Employment type" value={p.type} options={EMPLOYMENT_TYPES} any="Any type" />
          <Select name="skill" label="Skill" value={p.skill} options={SKILLS} any="Any skill" />
          <Select name="minYears" label="Experience" value={p.minYears} options={[['2', '2+ years'], ['5', '5+ years'], ['10', '10+ years']]} any="Any experience" />
          <Select name="maxSalary" label="Max monthly salary" value={p.maxSalary} options={[['15000', 'Up to KES 15,000'], ['25000', 'Up to KES 25,000'], ['35000', 'Up to KES 35,000']]} any="Any salary" />
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="available" value="1" defaultChecked={p.available === '1'} className="size-4 accent-teal-600" />
            Available now only
          </label>
          <Select name="sort" label="Sort by" value={p.sort} options={[['experience', 'Most experienced'], ['salary', 'Salary: low to high']]} any="Recently updated" />
          <div className="flex gap-2 pt-1">
            <button className="btn-primary flex-1">Apply</button>
            <Link href="/nannies" className="btn-ghost">Reset</Link>
          </div>
          <Link href="/login?next=/nannies" className="block text-center text-xs font-semibold text-teal-700 hover:underline">Log in to save this search</Link>
        </form>

        <div>
          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((n) => <NannyCard key={n.id} n={n} />)}
            </div>
          ) : (
            <div className="card grid place-items-center gap-3 px-6 py-20 text-center">
              <p className="font-display text-xl font-semibold">No caregivers match those filters</p>
              <p className="max-w-sm text-sm text-navy-700/75">Try widening the county, removing a skill, or raising the salary limit.</p>
              <Link href="/nannies" className="btn-ghost mt-2">Clear all filters</Link>
            </div>
          )}
          <Pagination page={page} pages={pages} params={p} base="/nannies" />
        </div>
      </div>
    </div>
  )
}

function Select({ name, label, value, options, any }: { name: string; label: string; value?: string; options: (string | [string, string])[]; any: string }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select name={name} defaultValue={value ?? ''} className="field">
        <option value="">{any}</option>
        {options.map((o) => {
          const [v, l] = Array.isArray(o) ? o : [o, o]
          return <option key={v} value={v}>{l}</option>
        })}
      </select>
    </label>
  )
}
