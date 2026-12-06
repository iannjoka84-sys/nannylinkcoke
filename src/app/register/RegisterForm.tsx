'use client'

import Link from 'next/link'
import { useState } from 'react'
import { normaliseKenyanPhone } from '@/lib/phone'

type Role = 'employer' | 'job_seeker'
const ROLES: { id: Role; title: string; text: string }[] = [
  { id: 'employer', title: 'Employer', text: 'I’m a family or household looking to hire a nanny or caregiver.' },
  { id: 'job_seeker', title: 'Job Seeker', text: 'I’m a nanny, babysitter, house manager or caregiver looking for work.' },
]

export function RegisterForm({ counties, initialRole }: { counties: string[]; initialRole?: Role }) {
  const [role, setRole] = useState<Role | undefined>(initialRole)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const errs: Record<string, string> = {}
    if (!role) errs.role = 'Choose Employer or Job Seeker.'
    if (f.fullName.trim().length < 3) errs.fullName = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) errs.email = 'Enter a valid email address.'
    if (!normaliseKenyanPhone(f.phone)) errs.phone = 'Enter a valid Kenyan mobile number.'
    if (f.password.length < 10 || !/\d/.test(f.password) || !/[A-Za-z]/.test(f.password)) errs.password = 'Use at least 10 characters with letters and numbers.'
    if (!f.county) errs.county = 'Choose your county.'
    if (f.town.trim().length < 2) errs.town = 'Enter your town or estate.'
    if (!f.consent) errs.consent = 'You must accept the terms and privacy policy.'
    setErrors(errs)
    if (!Object.keys(errs).length) setDone(true)
  }

  if (done) {
    return (
      <div role="status" className="card mt-8 p-8 text-center">
        <p className="font-display text-2xl font-semibold">Your details look good</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-navy-700/75">
          Member accounts, with email verification and secure sign-in, are switching on shortly. Nothing has been stored yet — browse profiles and jobs in the meantime.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href={role === 'employer' ? '/nannies' : '/jobs'} className="btn-primary">{role === 'employer' ? 'Browse caregivers' : 'Browse jobs'}</Link>
          <Link href="/pricing" className="btn-ghost">See pricing</Link>
        </div>
      </div>
    )
  }

  const err = (k: string) => errors[k] && <span className="mt-1 block text-xs text-red-600">{errors[k]}</span>

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
      <fieldset>
        <legend className="label">I am registering as</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {ROLES.map((r) => (
            <label key={r.id} className={`card cursor-pointer p-5 transition ${role === r.id ? 'border-teal-500 ring-4 ring-teal-500/15' : 'hover:border-navy-700/30'}`}>
              <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} className="sr-only" />
              <span className="flex items-center justify-between font-semibold">
                {r.title}
                <span className={`size-4 rounded-full border-2 ${role === r.id ? 'border-teal-600 bg-teal-600 shadow-[inset_0_0_0_2px_white]' : 'border-line'}`} />
              </span>
              <span className="mt-1 block text-sm text-navy-700/70">{r.text}</span>
            </label>
          ))}
        </div>
        {err('role')}
      </fieldset>

      <div className="card grid gap-4 p-6 sm:grid-cols-2">
        <label className="block sm:col-span-2"><span className="label">Full name</span><input name="fullName" autoComplete="name" className="field" />{err('fullName')}</label>
        <label className="block"><span className="label">Email</span><input name="email" type="email" autoComplete="email" className="field" />{err('email')}</label>
        <label className="block"><span className="label">Phone number</span><input name="phone" inputMode="tel" autoComplete="tel" placeholder="0712 345 678" className="field" />{err('phone')}</label>
        <label className="block sm:col-span-2"><span className="label">Password</span><input name="password" type="password" autoComplete="new-password" className="field" />{err('password')}</label>
        <label className="block">
          <span className="label">County</span>
          <select name="county" defaultValue="" className="field"><option value="">Select county</option>{counties.map((c) => <option key={c}>{c}</option>)}</select>
          {err('county')}
        </label>
        <label className="block"><span className="label">Town / estate</span><input name="town" className="field" />{err('town')}</label>
        <label className="flex gap-2.5 text-sm sm:col-span-2">
          <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-teal-600" />
          <span>
            I accept the <Link href="/legal/terms" className="font-semibold text-teal-700 underline">terms of service</Link> and{' '}
            <Link href="/legal/privacy" className="font-semibold text-teal-700 underline">privacy policy</Link>, and consent to NannyLink processing my personal data as described.
          </span>
        </label>
        <div className="sm:col-span-2">{err('consent')}</div>
      </div>
      <button className="btn-primary w-full py-3 text-base">Create account</button>
      <p className="text-center text-sm text-navy-700/70">Already a member? <Link href="/login" className="font-semibold text-teal-700">Log in</Link></p>
    </form>
  )
}
