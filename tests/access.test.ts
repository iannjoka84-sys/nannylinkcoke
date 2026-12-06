import { describe, expect, it } from 'vitest'
import { featuredNannies, getJob, getNanny, searchJobs, searchNannies } from '../src/lib/access'
import { JOBS, NANNIES } from '../src/lib/fixtures'
import { canViewEmployers, canViewNannies, hasActiveEntitlement, type Subscription, type Viewer } from '../src/lib/viewer'

const future = new Date(Date.now() + 86_400_000).toISOString()
const past = new Date(Date.now() - 1000).toISOString()
const member = (role: 'employer' | 'job_seeker', sub: Partial<Subscription> | null, suspended = false): Viewer => ({
  kind: 'member',
  role,
  suspended,
  subscription: sub && { planId: 'x', status: 'active', expiresAt: future, ...sub },
})

const visitor: Viewer = { kind: 'visitor' }
const freeEmployer = member('employer', null)
const paidEmployer = member('employer', {})
const paidSeeker = member('job_seeker', {})

const PUBLIC_NANNY_KEYS = ['locked', 'id', 'category', 'county', 'experienceBand', 'employmentTypes', 'verified'].sort()
const PUBLIC_JOB_KEYS = ['locked', 'id', 'category', 'employmentType', 'county', 'postedAt', 'verified'].sort()

function leaks(json: string, values: string[]) {
  return values.filter((v) => json.includes(v))
}

describe('entitlement', () => {
  it('requires an active, unexpired subscription on an unsuspended account', () => {
    expect(hasActiveEntitlement(visitor)).toBe(false)
    expect(hasActiveEntitlement(freeEmployer)).toBe(false)
    expect(hasActiveEntitlement(paidEmployer)).toBe(true)
    expect(hasActiveEntitlement(member('employer', { expiresAt: past }))).toBe(false)
    for (const status of ['pending', 'failed', 'cancelled', 'expired'] as const) {
      expect(hasActiveEntitlement(member('employer', { status }))).toBe(false)
    }
    expect(hasActiveEntitlement(member('employer', {}, true))).toBe(false)
  })

  it('scopes unlocks to the membership type', () => {
    expect(canViewNannies(paidEmployer)).toBe(true)
    expect(canViewNannies(paidSeeker)).toBe(false)
    expect(canViewEmployers(paidSeeker)).toBe(true)
    expect(canViewEmployers(paidEmployer)).toBe(false)
  })
})

describe('caregiver profiles', () => {
  const lockedViewers = { visitor, freeEmployer, paidSeeker, expired: member('employer', { expiresAt: past }), suspended: member('employer', {}, true) }

  for (const [name, viewer] of Object.entries(lockedViewers)) {
    it(`returns only public fields to ${name}`, () => {
      const views = [...searchNannies({}, viewer).results, ...featuredNannies(viewer), ...NANNIES.map((n) => getNanny(n.id, viewer)!)]
      for (const v of views) expect(Object.keys(v).sort()).toEqual(PUBLIC_NANNY_KEYS)
      const json = JSON.stringify(views)
      const secrets = NANNIES.flatMap((n) => [n.displayName, n.phone, n.email, n.bio, n.town, ...(n.photo ? [n.photo] : []), ...n.gallery])
      expect(leaks(json, secrets)).toEqual([])
    })
  }

  it('unlocks full profiles for an entitled employer', () => {
    const v = getNanny(NANNIES[0].id, paidEmployer)!
    expect(v.locked).toBe(false)
    if (!v.locked) expect(v.phone).toBe(NANNIES[0].phone)
  })
})

describe('vacancies and employer details', () => {
  it('returns only public fields to non-entitled viewers', () => {
    for (const viewer of [visitor, paidEmployer, member('job_seeker', { status: 'cancelled' })]) {
      const views = [...searchJobs({}, viewer).results, ...JOBS.map((j) => getJob(j.id, viewer)!)]
      for (const v of views) expect(Object.keys(v).sort()).toEqual(PUBLIC_JOB_KEYS)
      const secrets = JOBS.flatMap((j) => [j.title, j.householdName, j.phone, j.email, j.description])
      expect(leaks(JSON.stringify(views), secrets)).toEqual([])
    }
  })

  it('unlocks vacancies for an entitled job seeker', () => {
    const v = getJob(JOBS[0].id, paidSeeker)!
    expect(v.locked).toBe(false)
  })
})

describe('search', () => {
  it('filters and paginates', () => {
    const r = searchNannies({ county: 'Nairobi' }, visitor)
    expect(r.total).toBe(NANNIES.filter((n) => n.county === 'Nairobi').length)
    expect(searchNannies({ county: 'Nowhere' }, visitor).results).toEqual([])
  })
})
