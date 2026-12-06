import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LEGAL } from '@/lib/legal'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return Object.keys(LEGAL).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = LEGAL[(await params).slug]
  return doc ? { title: doc.title, description: doc.summary } : {}
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params
  const doc = LEGAL[slug]
  if (!doc) notFound()

  return (
    <div className="container-x grid gap-10 py-14 lg:grid-cols-[220px_1fr]">
      <nav className="space-y-1 text-sm lg:sticky lg:top-24 lg:h-fit" aria-label="Policies">
        {Object.entries(LEGAL).map(([s, d]) => (
          <Link key={s} href={`/legal/${s}`} className={`block rounded-lg px-3 py-2 ${s === slug ? 'bg-mist font-semibold' : 'text-navy-700/75 hover:text-navy-900'}`}>{d.title}</Link>
        ))}
      </nav>
      <article className="max-w-2xl">
        <p className="eyebrow mb-2">Legal & safety</p>
        <h1 className="font-display text-4xl font-semibold">{doc.title}</h1>
        <p className="mt-3 text-lg text-navy-700/75">{doc.summary}</p>
        <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-xs text-navy-700/70">Draft for review — last updated 13 October 2026.</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="mb-3 font-display text-xl font-semibold">{s.heading}</h2>
            {s.body.map((p) => <p key={p} className="mb-3 leading-relaxed text-navy-700/85">{p}</p>)}
          </section>
        ))}
      </article>
    </div>
  )
}
