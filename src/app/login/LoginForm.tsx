'use client'

import Link from 'next/link'
import { useState } from 'react'

export function LoginForm() {
  const [mode, setMode] = useState<'login' | 'reset'>('login')
  const [notice, setNotice] = useState('')

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email'))
    if (!/^\S+@\S+\.\S+$/.test(email)) return setNotice('Enter a valid email address.')
    setNotice(
      mode === 'login'
        ? 'Member sign-in is switching on shortly. Browse profiles and jobs in the meantime.'
        : 'Password reset emails switch on with member accounts. Nothing has been sent yet.',
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card mt-8 space-y-4 p-7">
      <label className="block"><span className="label">Email</span><input name="email" type="email" autoComplete="email" className="field" /></label>
      {mode === 'login' && (
        <label className="block"><span className="label">Password</span><input name="password" type="password" autoComplete="current-password" className="field" /></label>
      )}
      {notice && <p role="status" className="rounded-xl bg-mist p-3 text-sm text-navy-700">{notice}</p>}
      <button className="btn-primary w-full py-3">{mode === 'login' ? 'Log in' : 'Send reset link'}</button>
      <div className="flex justify-between text-sm">
        <button type="button" onClick={() => { setMode(mode === 'login' ? 'reset' : 'login'); setNotice('') }} className="font-semibold text-teal-700">
          {mode === 'login' ? 'Forgot password?' : 'Back to log in'}
        </button>
        <Link href="/register" className="font-semibold text-navy-700">Create account</Link>
      </div>
    </form>
  )
}
