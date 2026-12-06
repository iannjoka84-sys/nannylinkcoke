import type { Metadata } from 'next'
import { CheckIcon } from '@/components/Icons'
import { PricingPlans } from '@/components/PricingPlans'
import { PLANS } from '@/lib/fixtures'
import type { SearchParams } from '@/lib/params'

export const metadata: Metadata = { title: 'Pricing', description: 'NannyLink Kenya membership plans in Kenyan shillings.' }

const COMPARE: [string, boolean, boolean][] = [
  ['Create a profile', true, true],
  ['Search and browse locked previews', true, true],
  ['View full profiles and photos', false, true],
  ['See phone numbers and email', false, true],
  ['Message, apply and invite', false, true],
  ['Verification badge eligibility', true, true],
]

export default async function PricingPage({ searchParams }: { searchParams: SearchParams }) {
  const initial = (await searchParams).for === 'job_seeker' ? 'job_seeker' : 'employer'
  return (
    <div className="container-x py-14">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="eyebrow mb-2">Pricing</p>
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Membership that unlocks connection</h1>
        <p className="mt-4 text-navy-700/75">Profiles are free to create. Subscribe to unlock complete profiles, contact details and messaging. Prices in KES, paid via M-Pesa.</p>
      </header>
      <PricingPlans plans={PLANS} initial={initial} />

      <section className="mt-20 grid gap-10 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <caption className="p-5 text-left font-display text-xl font-semibold">Free vs. subscribed</caption>
            <thead className="bg-mist text-xs text-navy-700/70">
              <tr><th className="px-5 py-3 text-left font-semibold">Feature</th><th className="px-5 py-3 font-semibold">Free</th><th className="px-5 py-3 font-semibold">Subscribed</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARE.map(([f, free, paid]) => (
                <tr key={f}>
                  <td className="px-5 py-3">{f}</td>
                  {[free, paid].map((v, i) => (
                    <td key={i} className="px-5 py-3 text-center">{v ? <CheckIcon className="mx-auto size-4 text-teal-600" /> : <span className="text-navy-700/30">—</span>}<span className="sr-only">{v ? 'Included' : 'Not included'}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-3xl bg-navy-900 p-8 text-white">
          <h2 className="font-display text-2xl font-semibold">How M-Pesa payment works</h2>
          <ol className="mt-6 space-y-5 text-sm">
            {[
              ['Choose a plan', 'Pick the membership and confirm the Safaricom number to charge.'],
              ['Approve on your phone', 'An STK Push prompt appears. Enter your M-Pesa PIN to authorise.'],
              ['We confirm with Safaricom', 'Your membership activates only once Safaricom confirms the payment to our servers — never just because a prompt was sent.'],
              ['Start connecting', 'Profiles unlock instantly. Your receipt appears in your transaction history.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-teal-500 font-bold text-navy-950">{i + 1}</span>
                <div><p className="font-semibold">{t}</p><p className="text-white/70">{d}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-white/50">Cancel any time; access continues until the end of the paid period. See the subscription terms and refund policy.</p>
        </div>
      </section>
    </div>
  )
}
