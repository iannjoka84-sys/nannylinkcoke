'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Plan } from '@/lib/fixtures'
import { CheckIcon } from './Icons'

export function PricingPlans({ plans, initial = 'employer' }: { plans: Plan[]; initial?: Plan['audience'] }) {
  const [audience, setAudience] = useState<Plan['audience']>(initial)
  const shown = plans.filter((p) => p.audience === audience)

  return (
    <div>
      <div role="tablist" aria-label="Membership type" className="mx-auto mb-10 flex w-fit rounded-full bg-mist p-1 text-sm font-semibold">
        {(['employer', 'job_seeker'] as const).map((a) => (
          <button
            key={a}
            role="tab"
            aria-selected={audience === a}
            onClick={() => setAudience(a)}
            className={`rounded-full px-5 py-2 transition ${audience === a ? 'bg-navy-900 text-white shadow' : 'text-navy-700 hover:text-navy-900'}`}
          >
            {a === 'employer' ? 'For families & employers' : 'For nannies & caregivers'}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {shown.map((p) => (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 ${p.highlight ? 'bg-navy-900 text-white shadow-2xl shadow-navy-900/25' : 'card'}`}
          >
            {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-teal-500 px-3 py-1 text-xs font-bold text-navy-950">Most popular</span>}
            <h3 className="text-sm font-semibold tracking-wide uppercase opacity-80">{p.name}</h3>
            <p className="mt-3 flex items-baseline gap-1.5">
              <span className="text-sm font-semibold opacity-70">KES</span>
              <span className="font-display text-4xl font-semibold">{p.priceKes.toLocaleString('en-KE')}</span>
            </p>
            <p className="text-sm opacity-70">for {p.durationDays} days</p>
            <ul className="my-7 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <CheckIcon className={`mt-0.5 size-4 shrink-0 ${p.highlight ? 'text-teal-500' : 'text-teal-600'}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Link href={`/pricing/checkout?plan=${p.id}`} className={`mt-auto ${p.highlight ? 'btn-primary' : 'btn-navy'}`}>
              Choose {p.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
