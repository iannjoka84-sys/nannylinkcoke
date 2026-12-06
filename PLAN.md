# NannyLink Kenya — Product roadmap

NannyLink Kenya is a two-sided marketplace: families (employers) and domestic workers (job seekers) create free profiles, and a paid, verified membership unlocks full profiles, contact details and messaging. The core rule — **protected data never leaves the server for a viewer without an active entitlement** — is already enforced in milestone 1 and every later milestone builds on it.

## Platform decisions

| Concern | Choice | Notes |
| --- | --- | --- |
| App | Next.js 15 (App Router, TypeScript), Tailwind CSS v4 | Deployed on Netlify |
| Database | Netlify Database (managed Postgres) + Drizzle ORM | Postgres Row Level Security policies on every table, mirroring the server checks. Replaces the Supabase Postgres in the original brief so data, functions and deploys live on one platform. |
| Auth | Netlify Identity (`@netlify/identity`) | Email verification, password reset, session cookies. Role stored in `app_metadata` (server-writable only). |
| Private images | Netlify Blobs (private store) | Photos and documents never get public URLs; a server route streams them after an entitlement check using short-lived HMAC-signed URLs. Public cards use server-generated blurred derivatives. |
| Payments | M-Pesa Daraja (STK Push + callback), optional card provider later | Sandbox in development, env-var secrets. |

## Milestones

### 1. Product surface ✅ (done)
Homepage, Find a Nanny search, caregiver profile, Find a Job, vacancy detail, pricing, M-Pesa checkout UI, registration (role choice), login/reset UI, legal pages. Stub data in `src/lib/fixtures.ts`; server-side projection in `src/lib/access.ts`; reusable `ProfileLock`; product-preview switcher; Vitest tests proving locked views contain no protected fields.

### 2. Accounts and database foundations
- Netlify Identity sign-up/login/logout/reset/email verification; registration writes role + consent timestamp server-side (role immutable, admin role only via Identity admin).
- Drizzle schema + migrations for all tables: `profiles`, `nanny_profiles`, `employer_profiles`, `profile_images`, `job_vacancies`, `job_applications`, `saved_profiles`, `subscription_plans`, `subscriptions`, `payment_transactions`, `conversations`, `conversation_members`, `messages`, `verification_requests`, `user_reports`, `blocked_users`, `notifications`, `admin_audit_logs`, `site_settings` (UUIDs, FKs, timestamps, indexes, check constraints, RLS).
- Replace `getViewer()` stub with the real session + subscription lookup; remove `PreviewBar` and `/preview`.
- Seed script with demo accounts.

### 3. Profiles and image management
- Job seeker and employer Edit Profile dashboards (all fields from the brief, completion indicator, availability status).
- Photo upload to private Blobs: type/size validation, preview, replace, reorder, delete, primary photo; ownership enforced server-side.
- Signed, short-lived image route + blurred public derivative generation.

### 4. Search on the database
- Move `searchNannies` / `searchJobs` to SQL with the same projection; saved searches; pagination; rate limiting on search endpoints.

### 5. Subscriptions and M-Pesa
- Admin-editable plans (`subscription_plans`); checkout → Daraja STK Push with unique references; callback endpoint with validation, idempotency on `CheckoutRequestID`, amount/phone correlation; STK query reconciliation (scheduled function) for pending payments; activation only on verified success; status page, renewal date, cancellation, transaction history.
- Tests: success, failure, pending, duplicate callbacks, expired/cancelled/suspended access.

### 6. Vacancies, applications and messaging
- Employer vacancy CRUD (draft/publish/pause/close/delete), applications, shortlists, invitations, saved profiles.
- Conversations with read receipts, unread counts, notifications, blocking and reporting — all gated by entitlement on the server.

### 7. Verification and safety
- Document submission to private storage, review queue, states (not submitted / pending / verified / rejected / expired), badge only when verified.
- Reports, fraud flags, suspicious-account heuristics, suspension.

### 8. Admin dashboard
- Stats, user/vacancy moderation, verification review, subscriptions, payments, revenue, refunds/disputes, reports, suspension/restoration, pricing and site settings, audit log of every admin action (including any access to protected records, with a stated reason).

### 9. Compliance and launch
- Data export and account deletion, consent management, retention jobs.
- ODPC registration (see README), legal review of `/legal/*` drafts, production Daraja credentials, security review and end-to-end tests.
