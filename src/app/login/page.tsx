import type { Metadata } from 'next'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = { title: 'Log in' }

export default function LoginPage() {
  return (
    <div className="container-x grid min-h-[70vh] place-items-center py-14">
      <div className="w-full max-w-md">
        <h1 className="text-center font-display text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-center text-navy-700/75">Log in to manage your profile, subscription and messages.</p>
        <LoginForm />
      </div>
    </div>
  )
}
