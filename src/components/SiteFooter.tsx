import Link from 'next/link'
import { Logo } from './Logo'

const COLS = [
  { title: 'Families', links: [['Find a Nanny', '/nannies'], ['Pricing', '/pricing'], ['How It Works', '/#how-it-works'], ['Safety guidelines', '/legal/safety']] },
  { title: 'Caregivers', links: [['Find a Job', '/jobs'], ['Create a free profile', '/register?role=job_seeker'], ['Verification', '/#safety'], ['FAQ', '/#faq']] },
  { title: 'Legal', links: [['Privacy policy', '/legal/privacy'], ['Terms of service', '/legal/terms'], ['Subscription terms', '/legal/subscription-terms'], ['Refund policy', '/legal/refunds']] },
]

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy-950 text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-sm">Find care. Build trust. Connect with confidence.</p>
          <div className="space-y-1 text-sm">
            <p><span className="text-white/45">Support:</span> <a className="hover:text-white" href="mailto:support@nannylink.co.ke">support@nannylink.co.ke</a></p>
            <p><span className="text-white/45">Phone:</span> <a className="hover:text-white" href="tel:+254700000000">+254 700 000 000</a></p>
            <p><span className="text-white/45">Hours:</span> Mon–Sat, 8am – 6pm EAT</p>
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3 text-sm font-semibold text-white">{c.title}</h3>
            <ul className="space-y-2 text-sm">
              {c.links.map(([label, href]) => (
                <li key={href}><Link className="transition hover:text-teal-500" href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} NannyLink Kenya. All rights reserved.</p>
          <p>Personal data is handled in line with Kenya’s Data Protection Act, 2019.</p>
        </div>
      </div>
    </footer>
  )
}
