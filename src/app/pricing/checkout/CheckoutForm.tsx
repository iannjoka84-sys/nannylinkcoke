'use client'

import Link from 'next/link'
import { useState } from 'react'
import { kes } from '@/lib/format'
import { normaliseKenyanPhone } from '@/lib/phone'

export function CheckoutForm({ amount }: { amount: number }) {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState<string | null>(null)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const msisdn = normaliseKenyanPhone(phone)
    if (!msisdn) return setError('Enter a valid Safaricom number, e.g. 0712 345 678.')
    setError('')
    setSubmitted(msisdn)
  }

  if (submitted) {
    return (
      <div role="status" className="mt-8 max-w-lg rounded-2xl border border-teal-100 bg-teal-50 p-6">
        <p className="font-semibold text-teal-700">M-Pesa checkout is being connected</p>
        <p className="mt-2 text-sm text-navy-700/80">
          Your number <strong>+{submitted}</strong> is valid. Live STK Push payments switch on together with member accounts, so no payment has been requested and nothing has been charged.
        </p>
        <Link href="/register" className="btn-primary mt-5">Create your free account</Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 max-w-lg space-y-4">
      <label className="block">
        <span className="label">M-Pesa phone number</span>
        <div className="flex">
          <span className="grid place-items-center rounded-l-xl border border-r-0 border-line bg-mist px-3 text-sm font-semibold">🇰🇪</span>
          <input
            className="field rounded-l-none" inputMode="tel" autoComplete="tel" placeholder="0712 345 678"
            value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!error} aria-describedby="phone-err"
          />
        </div>
        <span id="phone-err" className="mt-1.5 block text-xs text-red-600">{error}</span>
      </label>
      <button className="btn-primary w-full py-3 text-base">Pay {kes(amount)} with M-Pesa</button>
      <p className="text-xs text-navy-700/60">
        By paying you agree to the <Link href="/legal/subscription-terms" className="underline">subscription terms</Link> and <Link href="/legal/refunds" className="underline">refund policy</Link>.
      </p>
    </form>
  )
}
