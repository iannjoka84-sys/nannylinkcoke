import { ShieldIcon } from './Icons'

export function VerifiedBadge({ verified }: { verified: boolean }) {
  if (!verified) return null
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
      <ShieldIcon className="size-3.5" /> Verified
    </span>
  )
}

export function AvailabilityDot({ status }: { status: string }) {
  const tone = status === 'Available now' ? 'bg-teal-500' : status === 'Available soon' ? 'bg-amber-400' : 'bg-navy-700/30'
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-700">
      <span className={`size-2 rounded-full ${tone}`} /> {status}
    </span>
  )
}
