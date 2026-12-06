import { JOBS, NANNIES, type Category, type EmploymentType, type JobRecord, type NannyRecord } from './fixtures'
import { experienceBand } from './format'
import { canViewEmployers, canViewNannies, type Viewer } from './viewer'

// Server-side projections. Locked results contain ONLY the public fields below,
// so protected data never reaches the browser — CSS blur is presentation only.

export interface PublicNanny {
  locked: true
  id: string
  category: Category
  county: string
  experienceBand: string
  employmentTypes: EmploymentType[]
  verified: boolean
}
export type UnlockedNanny = Omit<NannyRecord, 'verification'> & { locked: false; verified: boolean; experienceBand: string }
export type NannyView = PublicNanny | UnlockedNanny

export interface PublicJob {
  locked: true
  id: string
  category: Category
  employmentType: EmploymentType
  county: string
  postedAt: string
  verified: boolean
}
export type UnlockedJob = Omit<JobRecord, 'verification'> & { locked: false; verified: boolean }
export type JobView = PublicJob | UnlockedJob

function projectNanny(n: NannyRecord, viewer: Viewer): NannyView {
  const verified = n.verification === 'verified'
  if (!canViewNannies(viewer)) {
    return { locked: true, id: n.id, category: n.category, county: n.county, experienceBand: experienceBand(n.years), employmentTypes: n.employmentTypes, verified }
  }
  const { verification: _v, ...rest } = n
  return { ...rest, locked: false, verified, experienceBand: experienceBand(n.years) }
}

function projectJob(j: JobRecord, viewer: Viewer): JobView {
  const verified = j.verification === 'verified'
  if (!canViewEmployers(viewer)) {
    return { locked: true, id: j.id, category: j.category, employmentType: j.employmentType, county: j.county, postedAt: j.postedAt, verified }
  }
  const { verification: _v, ...rest } = j
  return { ...rest, locked: false, verified }
}

export const PAGE_SIZE = 6

export interface NannyQuery {
  county?: string
  category?: string
  type?: string
  skill?: string
  minYears?: number
  maxSalary?: number
  available?: boolean
  sort?: 'recent' | 'experience' | 'salary'
  page?: number
}

export function searchNannies(q: NannyQuery, viewer: Viewer) {
  let rows = NANNIES.filter(
    (n) =>
      (!q.county || n.county === q.county) &&
      (!q.category || n.category === q.category) &&
      (!q.type || n.employmentTypes.includes(q.type as EmploymentType)) &&
      (!q.skill || n.skills.includes(q.skill)) &&
      (!q.minYears || n.years >= q.minYears) &&
      (!q.maxSalary || n.salaryKes <= q.maxSalary) &&
      (!q.available || n.availability === 'Available now'),
  )
  rows = [...rows].sort((a, b) =>
    q.sort === 'experience' ? b.years - a.years : q.sort === 'salary' ? a.salaryKes - b.salaryKes : b.updatedAt.localeCompare(a.updatedAt),
  )
  const page = Math.max(1, q.page ?? 1)
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  return {
    total: rows.length,
    page,
    pages,
    results: rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((n) => projectNanny(n, viewer)),
  }
}

export function getNanny(id: string, viewer: Viewer) {
  const n = NANNIES.find((x) => x.id === id)
  return n ? projectNanny(n, viewer) : null
}

export function featuredNannies(viewer: Viewer) {
  return NANNIES.filter((n) => n.verification === 'verified').slice(0, 4).map((n) => projectNanny(n, viewer))
}

export interface JobQuery {
  county?: string
  category?: string
  type?: string
  page?: number
}

export function searchJobs(q: JobQuery, viewer: Viewer) {
  const rows = JOBS.filter(
    (j) => (!q.county || j.county === q.county) && (!q.category || j.category === q.category) && (!q.type || j.employmentType === q.type),
  ).sort((a, b) => b.postedAt.localeCompare(a.postedAt))
  const page = Math.max(1, q.page ?? 1)
  return {
    total: rows.length,
    page,
    pages: Math.max(1, Math.ceil(rows.length / PAGE_SIZE)),
    results: rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((j) => projectJob(j, viewer)),
  }
}

export function getJob(id: string, viewer: Viewer) {
  const j = JOBS.find((x) => x.id === id)
  return j ? projectJob(j, viewer) : null
}

/** Aggregate, non-identifying counts that are safe to show everyone. */
export function publicStats() {
  const byCategory = Object.fromEntries(
    (['Nanny', 'Babysitter', 'House manager', 'Caregiver'] as Category[]).map((c) => [c, NANNIES.filter((n) => n.category === c).length]),
  ) as Record<Category, number>
  return { caregivers: NANNIES.length, jobs: JOBS.length, byCategory }
}
