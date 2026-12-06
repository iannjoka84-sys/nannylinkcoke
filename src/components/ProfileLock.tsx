import Link from 'next/link'
import { lowestPrice } from '@/lib/fixtures'
import { kes } from '@/lib/format'
import { LockIcon } from './Icons'

type Audience = 'employer' | 'job_seeker'

interface Props {
  locked: boolean
  /** Which membership unlocks this content. */
  audience: Audience
  variant?: 'card' | 'page'
  /** When locked, pass decoy placeholder content only — never real profile data. */
  children: React.ReactNode
}

const AUDIENCE_LABEL: Record<Audience, string> = { employer: 'Employer plans', job_seeker: 'Job seeker plans' }

/**
 * Visual lock for profile cards and full profile pages. The blur is purely
 * presentational: callers render server-projected data, so locked content is a
 * decoy and nothing protected exists in the DOM to un-blur.
 */
export function ProfileLock({ locked, audience, variant = 'card', children }: Props) {
  if (!locked) return <>{children}</>
  const href = `/pricing?for=${audience}`
  const from = `${AUDIENCE_LABEL[audience]} from ${kes(lowestPrice(audience))}/month`

  return (
    <div className="relative isolate overflow-hidden rounded-[inherit]">
      <div className="locked-blur" aria-hidden="true" inert>
        {children}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/10 via-navy-900/35 to-navy-900/70" aria-hidden="true" />
      {variant === 'card' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center text-white">
          <span className="grid size-11 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur">
            <LockIcon />
          </span>
          <p className="text-sm font-semibold drop-shadow">Profile Locked — Subscribe to View</p>
          <Link href={href} className="btn-primary px-4 py-2 text-xs">Unlock Profile</Link>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-start justify-center p-5 pt-16 sm:pt-24">
          <div role="region" aria-label="Locked profile" className="w-full max-w-md animate-rise rounded-3xl bg-white/95 p-7 text-center shadow-2xl shadow-navy-950/30 ring-1 ring-white sm:p-9">
            <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-navy-900 text-white">
              <LockIcon className="size-6" />
            </span>
            <p className="eyebrow mb-2">Profile Locked — Subscribe to View</p>
            <h2 className="font-display text-2xl font-semibold">Unlock Full Profile</h2>
            <p className="mt-2 text-sm text-navy-700/80">Subscribe to view complete profiles and connect directly.</p>
            <Link href={href} className="btn-primary mt-6 w-full py-3 text-base">Subscribe Now</Link>
            <p className="mt-3 text-xs text-navy-700/60">{from} · Pay securely with M-Pesa</p>
          </div>
        </div>
      )}
    </div>
  )
}

/** Generic decoy text used under the blur. Identical for every profile, so it reveals nothing. */
export function DecoyLines({ lines = 3 }: { lines?: number }) {
  const words = ['Profile details are available to members', 'with an active subscription on NannyLink', 'Kenya. Subscribe to view this information']
  return (
    <div className="space-y-1.5 text-sm text-navy-700">
      {Array.from({ length: lines }, (_, i) => <p key={i}>{words[i % words.length]}</p>)}
    </div>
  )
}
