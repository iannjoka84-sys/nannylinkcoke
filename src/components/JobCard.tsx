import Link from 'next/link'
import type { JobView } from '@/lib/access'
import { kes, shortDate } from '@/lib/format'
import { VerifiedBadge } from './Badges'
import { ClockIcon, PinIcon } from './Icons'
import { DecoyLines, ProfileLock } from './ProfileLock'

export function JobCard({ j }: { j: JobView }) {
  return (
    <article className="card flex flex-col gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip bg-teal-50 text-teal-700">{j.category}</span>
        <span className="chip">{j.employmentType}</span>
        <VerifiedBadge verified={j.verified} />
        <span className="ml-auto text-xs text-navy-700/60">Posted {shortDate(j.postedAt)}</span>
      </div>
      <div className="rounded-xl">
        <ProfileLock locked={j.locked} audience="job_seeker">
          {j.locked ? (
            <div className="min-h-36 space-y-2 p-1">
              <p className="font-display text-lg font-semibold">Vacancy title hidden</p>
              <p className="text-sm font-medium">Household name</p>
              <DecoyLines lines={2} />
            </div>
          ) : (
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold">{j.title}</h3>
              <p className="text-sm font-medium text-teal-700">{j.householdName}</p>
              <p className="line-clamp-2 text-sm text-navy-700/80">{j.description}</p>
            </div>
          )}
        </ProfileLock>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3 text-xs text-navy-700">
        <span className="inline-flex items-center gap-1"><PinIcon className="size-3.5" />{j.locked ? `${j.county} County` : `${j.town}, ${j.county}`}</span>
        {!j.locked && <span className="inline-flex items-center gap-1"><ClockIcon className="size-3.5" />{j.minYears}+ yrs experience</span>}
        {!j.locked && <span className="ml-auto font-semibold text-navy-900">{kes(j.salaryMinKes)} – {kes(j.salaryMaxKes)}</span>}
      </div>
      <Link href={`/jobs/${j.id}`} className="btn-ghost w-full text-xs">{j.locked ? 'Open locked vacancy' : 'View vacancy and apply'}</Link>
    </article>
  )
}
