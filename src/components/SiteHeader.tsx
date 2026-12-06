'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Logo } from './Logo'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/nannies', label: 'Find a Nanny' },
  { href: '/jobs', label: 'Find a Job' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
]

export function SiteHeader() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const active = (href: string) => (href === '/' ? path === '/' : !href.includes('#') && path.startsWith(href))

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${active(n.href) ? 'bg-mist text-navy-900' : 'text-navy-700/80 hover:text-navy-900'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className="btn-ghost">Login</Link>
          <Link href="/register" className="btn-primary">Join free</Link>
        </div>
        <button className="btn-ghost px-3 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav">
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="container-x grid gap-1 pb-4 md:hidden" aria-label="Mobile">
          {[...NAV, { href: '/login', label: 'Login' }, { href: '/register', label: 'Join free' }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-mist">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
