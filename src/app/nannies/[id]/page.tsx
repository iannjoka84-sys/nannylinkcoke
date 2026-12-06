import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Avatar } from '@/components/Avatar'
import { AvailabilityDot, VerifiedBadge } from '@/components/Badges'
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/Icons'
import { DecoyLines, ProfileLock } from '@/components/ProfileLock'
import { getNanny, type UnlockedNanny } from '@/lib/access'
import { kes, shortDate } from '@/lib/format'
import { getViewer } from '@/lib/viewer'

type Props = { params: Promise<{ id: string }> }

// Metadata stays generic for everyone so names never leak into titles or link previews.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = getNanny((await params).id, { kind: 'visitor' })
  return n ? { title: `${n.category} profile · ${n.county} County`, robots: { index: false } } : {}
}

export default async function NannyProfile({ params }: Props) {
  const n = getNanny((await params).id, await getViewer())
  if (!n) notFound()

  return (
    <div className="container-x py-10">
      <Link href="/nannies" className="text-sm font-semibold text-teal-700 hover:underline">← Back to search</Link>

      <div className="mt-5 mb-6 flex flex-wrap items-center gap-2">
        <span className="chip bg-teal-50 text-teal-700">{n.category}</span>
        <span className="chip"><PinIcon className="size-3.5" /> {n.county} County</span>
        <span className="chip">{n.experienceBand} experience</span>
        {n.employmentTypes.map((t) => <span key={t} className="chip">{t}</span>)}
        <VerifiedBadge verified={n.verified} />
      </div>

      <div className="card overflow-hidden rounded-3xl">
        <ProfileLock locked={n.locked} audience="employer" variant="page">
          {n.locked ? <LockedBody /> : <FullBody n={n} />}
        </ProfileLock>
      </div>
    </div>
  )
}

function LockedBody() {
  return (
    <div className="grid min-h-[720px] gap-8 p-8 md:grid-cols-[220px_1fr]">
      <div className="space-y-3">
        <div className="size-40 overflow-hidden rounded-3xl"><Avatar alt="" /></div>
        <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded-xl bg-navy-100" />)}</div>
      </div>
      <div className="space-y-6">
        <div><p className="font-display text-3xl font-semibold">Member name</p><p className="text-sm">Town, preferred locations</p></div>
        {['About', 'Experience', 'Skills & languages', 'Salary & availability', 'Contact'].map((h) => (
          <section key={h} className="space-y-2"><h3 className="font-semibold">{h}</h3><DecoyLines lines={3} /></section>
        ))}
      </div>
    </div>
  )
}

function FullBody({ n }: { n: UnlockedNanny }) {
  return (
    <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-[260px_1fr]">
      <aside className="space-y-5">
        <div className="size-40 overflow-hidden rounded-3xl sm:size-52"><Avatar src={n.photo} alt={n.displayName} size="lg" /></div>
        {n.gallery.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {n.gallery.map((g) => (
              <img key={g} src={`/.netlify/images?url=${encodeURIComponent(g)}&w=200&h=200&fit=cover&fm=webp`} alt={`${n.displayName} gallery photo`} className="aspect-square rounded-xl object-cover" loading="lazy" />
            ))}
          </div>
        )}
        <div className="space-y-2 rounded-2xl bg-mist p-4 text-sm">
          <p className="flex items-center gap-2"><PhoneIcon /> <a href={`tel:${n.phone.replace(/\s/g, '')}`} className="font-semibold">{n.phone}</a></p>
          <p className="flex items-center gap-2"><MailIcon /> <a href={`mailto:${n.email}`} className="font-semibold break-all">{n.email}</a></p>
        </div>
        <p className="flex gap-2 rounded-2xl border border-dashed border-line p-4 text-xs text-navy-700/70">
          <ChatIcon className="size-4 shrink-0 text-teal-600" /> In-app messaging, shortlists and invitations arrive with member dashboards.
        </p>
        <div>
          <div className="mb-1 flex justify-between text-xs font-semibold"><span>Profile completion</span><span>{n.completion}%</span></div>
          <div className="h-2 rounded-full bg-mist"><div className="h-2 rounded-full bg-teal-500" style={{ width: `${n.completion}%` }} /></div>
          <p className="mt-2 text-xs text-navy-700/60">Last updated {shortDate(n.updatedAt)}</p>
        </div>
      </aside>

      <div className="space-y-8">
        <header>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{n.displayName}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-3 text-sm text-navy-700/75">
            <span>{n.town}, {n.county}</span>
            <AvailabilityDot status={n.availability} />
          </p>
        </header>
        <Section title="About">{<p className="leading-relaxed text-navy-700/85">{n.bio}</p>}</Section>
        <Section title="Experience">
          <p className="mb-3 text-sm"><strong>{n.years} years</strong> · Age groups: {n.ageGroups.join(', ')}</p>
          <ul className="space-y-3">
            {n.history.map((h) => (
              <li key={h.role + h.period} className="rounded-xl border border-line p-4">
                <p className="font-semibold">{h.role}</p>
                <p className="text-sm text-navy-700/70">{h.household} · {h.period}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-navy-700/60">References are held privately by NannyLink and shared only with the caregiver’s consent.</p>
        </Section>
        <Section title="Skills & languages">
          <div className="flex flex-wrap gap-1.5">
            {n.skills.map((s) => <span key={s} className="chip bg-teal-50 text-teal-700">{s}</span>)}
            {n.languages.map((l) => <span key={l} className="chip">{l}</span>)}
          </div>
          <p className="mt-3 text-sm text-navy-700/80"><strong>Education:</strong> {n.education}</p>
        </Section>
        <Section title="Work preferences">
          <dl className="grid gap-4 sm:grid-cols-3">
            <Fact k="Expected salary" v={`${kes(n.salaryKes)} / month`} />
            <Fact k="Can start" v={shortDate(n.startDate)} />
            <Fact k="Preferred areas" v={n.preferredLocations.join(', ')} />
          </dl>
        </Section>
        <p className="text-xs text-navy-700/50">See something wrong? <Link href="/legal/safety" className="underline">Report this profile</Link></p>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2 className="mb-3 font-display text-xl font-semibold">{title}</h2>{children}</section>
}

function Fact({ k, v }: { k: string; v: string }) {
  return <div className="rounded-xl bg-mist p-4"><dt className="text-xs text-navy-700/60">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>
}
