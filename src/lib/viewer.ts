import { cookies } from 'next/headers'

// Who is looking at the page, and what are they entitled to see?
// Today this is a product-preview stub driven by an httpOnly cookie (set by
// /preview). Milestones 2–5 replace it with the authenticated session and a
// server-side lookup of the verified, unexpired subscription.

export type Role = 'employer' | 'job_seeker'

export interface Subscription {
  planId: string
  status: 'active' | 'pending' | 'failed' | 'cancelled' | 'expired'
  expiresAt: string
}

export type Viewer =
  | { kind: 'visitor' }
  | { kind: 'member'; role: Role; suspended: boolean; subscription: Subscription | null }

export const PREVIEW_COOKIE = 'nl_preview'
export const PREVIEW_MODES = ['visitor', 'employer', 'job_seeker'] as const
export type PreviewMode = (typeof PREVIEW_MODES)[number]

export async function getViewer(): Promise<Viewer> {
  const mode = (await cookies()).get(PREVIEW_COOKIE)?.value
  if (mode === 'employer' || mode === 'job_seeker') {
    const expiresAt = new Date(Date.now() + 25 * 86_400_000).toISOString()
    return {
      kind: 'member',
      role: mode,
      suspended: false,
      subscription: { planId: mode === 'employer' ? 'emp-quarterly' : 'js-quarterly', status: 'active', expiresAt },
    }
  }
  return { kind: 'visitor' }
}

export function previewModeOf(viewer: Viewer): PreviewMode {
  return viewer.kind === 'visitor' ? 'visitor' : viewer.role
}

/** The single entitlement rule. Every protected read goes through this. */
export function hasActiveEntitlement(viewer: Viewer, now = new Date()): boolean {
  if (viewer.kind !== 'member' || viewer.suspended || !viewer.subscription) return false
  const { status, expiresAt } = viewer.subscription
  return status === 'active' && new Date(expiresAt) > now
}

/** Employers unlock caregiver profiles; job seekers unlock employer profiles and vacancies. */
export function canViewNannies(viewer: Viewer) {
  return hasActiveEntitlement(viewer) && viewer.kind === 'member' && viewer.role === 'employer'
}

export function canViewEmployers(viewer: Viewer) {
  return hasActiveEntitlement(viewer) && viewer.kind === 'member' && viewer.role === 'job_seeker'
}
