import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { VerifiedBadge } from '@/components/Badges'
import { CheckIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/Icons'
import { DecoyLines, ProfileLock } from '@/components/ProfileLock'
import { getJob, type UnlockedJob } from '@/lib/access'
import { kes, shortDate } from '@/lib/format'
import { getViewer } from '@/lib/viewer'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = getJob((await params).id, { kind: 'visitor' })
  return j ? { title: `${j.employmentType} ${j.category.toLowerCase()} vacancy · ${j.county} County`, robots: { index: false } } : {}
}

export default async function JobDetail({ params }: Props) {
  const j = getJob((await params).id, await getViewer())
  if (!j) notFound()

  return (
    <div className="container-x py-10">
      <Link href="/jobs" className="text-sm font-semibold text-teal-700 hover:underline">← Back to jobs</Link>
      <div className="mt-5 mb-6 flex flex-wrap items-center gap-2">
        <span className="chip bg-teal-50 text-teal-700">{j.category}</span>
        <span className="chip">{j.employmentType}</span>
        <span className="chip"><PinIcon className="size-3.5" /> {j.county} County</span>
        <span className="chip">Posted {shortDate(j.postedAt)}</span>
        <VerifiedBadge verified={j.verified} />
      </div>
      <div className="card overflow-hidden rounded-3xl">
        <ProfileLock locked={j.locked} audience="job_seeker" variant="page">
          {j.locked ? (
            <div className="min-h-[640px] space-y-6 p-8">
              <p className="font-display text-3xl font-semibold">Vacancy title hidden</p>
              {['About the household', 'The role', 'Requirements', 'Salary & schedule', 'Contact'].map((h) => (
                <section key={h} className="space-y-2"><h3 className="font-semibold">{h}</h3><DecoyLines lines={3} /></section>
              ))}
            </div>
          ) : (
            <Full j={j} />
          )}
        </ProfileLock>
      </div>
    </div>
  )
}

function Full({ j }: { j: UnlockedJob }) {
  return (
    <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_300px]">
      <div className="space-y-8">
        <header>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{j.title}</h1>
          <p className="mt-1 text-sm text-navy-700/75">{j.householdName} · {j.town}, {j.county}</p>
        </header>
        <section><h2 className="mb-2 font-display text-xl font-semibold">About the household</h2><p className="text-navy-700/85">{j.intro}</p></section>
        <section><h2 className="mb-2 font-display text-xl font-semibold">The role</h2><p className="leading-relaxed text-navy-700/85">{j.description}</p></section>
        <section>
          <h2 className="mb-3 font-display text-xl font-semibold">Requirements</h2>
          <ul className="space-y-2">
            {j.requirements.map((r) => <li key={r} className="flex gap-2 text-sm"><CheckIcon className="mt-0.5 size-4 text-teal-600" />{r}</li>)}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">{j.skills.map((s) => <span key={s} className="chip bg-teal-50 text-teal-700">{s}</span>)}</div>
        </section>
      </div>
      <aside className="space-y-4">
        <dl className="space-y-3 rounded-2xl bg-mist p-5 text-sm">
          {[
            ['Salary', `${kes(j.salaryMinKes)} – ${kes(j.salaryMaxKes)} / month`],
            ['Schedule', j.schedule],
            ['Start date', shortDate(j.startDate)],
            ['Experience', `${j.minYears}+ years`],
            ['Applicants', String(j.applicants)],
          ].map(([k, v]) => <div key={k}><dt className="text-xs text-navy-700/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <div className="space-y-2 rounded-2xl border border-line p-5 text-sm">
          <p className="flex items-center gap-2"><PhoneIcon /> <a className="font-semibold" href={`tel:${j.phone.replace(/\s/g, '')}`}>{j.phone}</a></p>
          <p className="flex items-center gap-2"><MailIcon /> <a className="font-semibold break-all" href={`mailto:${j.email}`}>{j.email}</a></p>
        </div>
        <p className="rounded-2xl border border-dashed border-line p-4 text-xs text-navy-700/70">One-click applications and employer messaging arrive with member dashboards.</p>
      </aside>
    </div>
  )
}
