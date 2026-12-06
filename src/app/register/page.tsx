import type { Metadata } from 'next'
import { RegisterForm } from './RegisterForm'
import { COUNTIES } from '@/lib/fixtures'
import type { SearchParams } from '@/lib/params'

export const metadata: Metadata = { title: 'Create your account' }

export default async function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
  const role = (await searchParams).role
  return (
    <div className="container-x py-14">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow mb-2">Join free</p>
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Create your NannyLink account</h1>
        <p className="mt-2 text-navy-700/75">Choose how you’ll use NannyLink. Your role is set once at sign-up.</p>
        <RegisterForm counties={COUNTIES} initialRole={role === 'employer' || role === 'job_seeker' ? role : undefined} />
      </div>
    </div>
  )
}
