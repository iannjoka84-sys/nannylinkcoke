import Link from 'next/link'
import type { NannyView } from '@/lib/access'
import { kes } from '@/lib/format'
import { Avatar } from './Avatar'
import { AvailabilityDot, VerifiedBadge } from './Badges'
import { ClockIcon, PinIcon } from './Icons'
import { DecoyLines, ProfileLock } from './ProfileLock'

export function NannyCard({ n }: { n: NannyView }) {
  return (
    <article className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
      <div className="relative aspect-[4/3] rounded-t-2xl">
        <ProfileLock locked={n.locked} audience="employer">
          <div className="aspect-[4/3]">
            <Avatar src={n.locked ? null : n.photo} alt={n.locked ? '' : n.displayName} />
          </div>
        </ProfileLock>
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="chip bg-white/90 backdrop-blur">{n.category}</span>
        </div>
        <div className="absolute top-3 right-3"><VerifiedBadge verified={n.verified} /></div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {n.locked ? (
          <>
            <div className="locked-blur" aria-hidden="true">
              <p className="font-display text-lg font-semibold">Member name</p>
              <DecoyLines lines={2} />
            </div>
            <p className="sr-only">Profile details are locked. Subscribe to view.</p>
          </>
        ) : (
          <>
            <div>
              <h3 className="font-display text-lg font-semibold">{n.displayName}</h3>
              <p className="line-clamp-2 text-sm text-navy-700/80">{n.bio}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {n.skills.slice(0, 3).map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3 text-xs text-navy-700">
          <span className="inline-flex items-center gap-1"><PinIcon className="size-3.5" />{n.locked ? `${n.county} County` : `${n.town}, ${n.county}`}</span>
          <span className="inline-flex items-center gap-1"><ClockIcon className="size-3.5" />{n.experienceBand}</span>
          {!n.locked && <AvailabilityDot status={n.availability} />}
          {!n.locked && <span className="ml-auto font-semibold text-navy-900">{kes(n.salaryKes)}/mo</span>}
        </div>
        <Link href={`/nannies/${n.id}`} className="btn-ghost w-full text-xs">
          {n.locked ? 'Open locked profile' : 'View full profile'}
        </Link>
      </div>
    </article>
  )
}
