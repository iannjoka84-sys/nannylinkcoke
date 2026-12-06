import Link from 'next/link'
import { Faq } from '@/components/Faq'
import { ArrowIcon, ChatIcon, CheckIcon, LockIcon, SearchIcon, ShieldIcon } from '@/components/Icons'
import { NannyCard } from '@/components/NannyCard'
import { PricingPlans } from '@/components/PricingPlans'
import { featuredNannies, publicStats } from '@/lib/access'
import { CATEGORIES, COUNTIES, EMPLOYMENT_TYPES, PLANS, SKILLS } from '@/lib/fixtures'
import { getViewer } from '@/lib/viewer'

const STEPS = {
  families: [
    ['Create a free account', 'Register as an employer and describe your household and the help you need.'],
    ['Search and shortlist', 'Filter caregivers by county, experience, skills and employment type.'],
    ['Subscribe to unlock', 'Pay with M-Pesa to see full profiles, photos and contact details.'],
    ['Message and hire', 'Invite candidates, chat safely in-app and agree on terms.'],
  ],
  caregivers: [
    ['Build your profile', 'Add your photo, experience, skills and the kind of work you want.'],
    ['Get verified', 'Submit your ID and references privately to earn a Verified badge.'],
    ['Find vacancies', 'Browse jobs from families across Kenya and save the ones you like.'],
    ['Apply and connect', 'Subscribe to apply, message employers and accept invitations.'],
  ],
}

export default async function Home() {
  const viewer = await getViewer()
  const featured = featuredNannies(viewer)
  const stats = publicStats()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <img src="/.netlify/images?url=/img/hero.png&w=1800&fm=webp&q=75" alt="" className="absolute inset-0 size-full object-cover object-right opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/20" />
        <div className="container-x relative py-20 sm:py-28">
          <div className="max-w-2xl animate-rise">
            <p className="eyebrow mb-4 text-teal-500">Find care. Build trust. Connect with confidence.</p>
            <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
              Find the Right Caregiver for Your <em className="text-teal-500 not-italic">Family.</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">Connect with nannies, babysitters and household professionals across Kenya.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nannies" className="btn-primary px-6 py-3 text-base">Find a Nanny <ArrowIcon /></Link>
              <Link href="/jobs" className="btn px-6 py-3 text-base text-white ring-1 ring-white/40 hover:bg-white/10">Find a Job</Link>
            </div>
          </div>

          <form action="/nannies" className="mt-12 grid animate-rise gap-3 rounded-3xl bg-white p-4 text-navy-900 shadow-2xl shadow-navy-950/40 [animation-delay:150ms] sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto] lg:p-3">
            <label className="block">
              <span className="label px-1">Location</span>
              <select name="county" className="field" defaultValue="">
                <option value="">All counties</option>
                {COUNTIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="label px-1">Experience</span>
              <select name="minYears" className="field" defaultValue="">
                <option value="">Any experience</option>
                <option value="2">2+ years</option>
                <option value="5">5+ years</option>
                <option value="10">10+ years</option>
              </select>
            </label>
            <label className="block">
              <span className="label px-1">Skills</span>
              <select name="skill" className="field" defaultValue="">
                <option value="">Any skill</option>
                {SKILLS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="label px-1">Employment type</span>
              <select name="type" className="field" defaultValue="">
                <option value="">Any type</option>
                {EMPLOYMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <button className="btn-primary self-end py-3 sm:col-span-2 lg:col-span-1"><SearchIcon /> Search</button>
          </form>
        </div>
      </section>

      {/* Public, non-identifying stats */}
      <section className="border-b border-line bg-mist">
        <div className="container-x grid grid-cols-2 gap-6 py-8 text-center sm:grid-cols-5">
          {CATEGORIES.map((c) => (
            <div key={c}>
              <p className="font-display text-2xl font-semibold">{stats.byCategory[c]}</p>
              <p className="text-xs text-navy-700/70">{c} profiles</p>
            </div>
          ))}
          <div>
            <p className="font-display text-2xl font-semibold text-teal-700">{stats.jobs}</p>
            <p className="text-xs text-navy-700/70">Open vacancies</p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-x py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Featured caregivers</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Verified professionals, ready to start</h2>
          </div>
          <Link href="/nannies" className="btn-ghost">Browse all profiles <ArrowIcon /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((n) => <NannyCard key={n.id} n={n} />)}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-mist py-20">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow mb-2">How it works</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Simple for families. Fair for caregivers.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {(['families', 'caregivers'] as const).map((k) => (
              <div key={k} className="card p-7 sm:p-9">
                <h3 className="mb-6 font-display text-xl font-semibold">{k === 'families' ? 'For families & employers' : 'For nannies & caregivers'}</h3>
                <ol className="space-y-5">
                  {STEPS[k].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${k === 'families' ? 'bg-navy-900 text-white' : 'bg-teal-600 text-white'}`}>{i + 1}</span>
                      <div>
                        <p className="font-semibold">{t}</p>
                        <p className="text-sm text-navy-700/75">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link href={`/register?role=${k === 'families' ? 'employer' : 'job_seeker'}`} className="btn-ghost mt-7">
                  {k === 'families' ? 'Register as an employer' : 'Register as a job seeker'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container-x py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow mb-2">Pricing</p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Free to join. Subscribe when you’re ready to connect.</h2>
          <p className="mt-3 text-navy-700/75">All prices in Kenyan shillings. Pay with M-Pesa.</p>
        </div>
        <PricingPlans plans={PLANS} />
      </section>

      {/* Safety */}
      <section id="safety" className="scroll-mt-20 bg-navy-900 py-20 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img src="/.netlify/images?url=/img/family.png&w=1000&fm=webp" alt="A family relaxing together in their garden" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow mb-2 text-teal-500">Safety & verification</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Trust is built in, not bolted on.</h2>
            <ul className="mt-8 space-y-5">
              {[
                [ShieldIcon, 'Real verification', 'ID documents and references are reviewed by our team. The Verified badge appears only after checks are complete.'],
                [LockIcon, 'Private by default', 'Profiles stay locked until a member subscribes. Protected details never leave our servers for unpaid visitors.'],
                [ChatIcon, 'Safe in-app messaging', 'Talk before you share numbers. Block or report anyone, any time.'],
                [CheckIcon, 'Active moderation', 'Suspicious accounts are flagged and reviewed. Reports are handled within 24 hours.'],
              ].map(([Icon, t, d]) => {
                const I = Icon as typeof ShieldIcon
                return (
                  <li key={t as string} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-teal-500"><I /></span>
                    <div>
                      <p className="font-semibold">{t as string}</p>
                      <p className="text-sm text-white/70">{d as string}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <Link href="/legal/safety" className="btn mt-8 text-white ring-1 ring-white/30 hover:bg-white/10">Read our safety guidelines</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x scroll-mt-20 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow mb-2">FAQ</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Questions, answered.</h2>
            <p className="mt-3 text-navy-700/75">Still unsure? Email <a className="font-semibold text-teal-700" href="mailto:support@nannylink.co.ke">support@nannylink.co.ke</a>.</p>
          </div>
          <Faq />
        </div>
      </section>
    </>
  )
}
