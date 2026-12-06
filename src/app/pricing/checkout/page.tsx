import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckoutForm } from './CheckoutForm'
import { CheckIcon } from '@/components/Icons'
import { planById } from '@/lib/fixtures'
import { kes } from '@/lib/format'
import type { SearchParams } from '@/lib/params'

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } }

export default async function Checkout({ searchParams }: { searchParams: SearchParams }) {
  const id = (await searchParams).plan
  const plan = typeof id === 'string' ? planById(id) : undefined
  if (!plan) notFound()

  return (
    <div className="container-x grid gap-8 py-14 lg:grid-cols-[1fr_420px]">
      <div>
        <Link href={`/pricing?for=${plan.audience}`} className="text-sm font-semibold text-teal-700 hover:underline">← Change plan</Link>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Pay with M-Pesa</h1>
        <p className="mt-2 max-w-lg text-navy-700/75">Enter the Safaricom number to charge. You’ll receive a prompt on your phone to approve the payment with your M-Pesa PIN.</p>
        <CheckoutForm amount={plan.priceKes} />
      </div>
      <aside className="card h-fit p-7">
        <p className="eyebrow mb-2">{plan.audience === 'employer' ? 'Employer membership' : 'Job seeker membership'}</p>
        <h2 className="font-display text-2xl font-semibold">{plan.name} plan</h2>
        <p className="mt-1 text-sm text-navy-700/70">{plan.durationDays} days of access</p>
        <ul className="my-6 space-y-2 text-sm">
          {plan.features.map((f) => <li key={f} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 text-teal-600" />{f}</li>)}
        </ul>
        <div className="flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm text-navy-700/70">Total due today</span>
          <span className="font-display text-2xl font-semibold">{kes(plan.priceKes)}</span>
        </div>
      </aside>
    </div>
  )
}
