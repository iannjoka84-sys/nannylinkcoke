# NannyLink Kenya

**Find care. Build trust. Connect with confidence.**

A marketplace connecting Kenyan families with nannies, babysitters, house managers and caregivers. Anyone can create a profile for free; profiles stay blurred and locked until a member holds an active, verified subscription paid via M-Pesa.

## What’s live

- **Home** — hero search, featured caregivers, how it works, pricing, safety, FAQ.
- **Find a Nanny** (`/nannies`) — filters for county, role, employment type, skill, experience, salary and availability; sorting; pagination; empty states.
- **Caregiver profile** (`/nannies/[id]`) — full-page lock for non-subscribers, complete profile for subscribed employers.
- **Find a Job** (`/jobs`) and **vacancy detail** (`/jobs/[id]`) — locked for non-subscribers, unlocked for subscribed job seekers.
- **Pricing** (`/pricing`) and **M-Pesa checkout** (`/pricing/checkout`).
- **Register** (role choice) and **Login / password reset** screens.
- **Legal & safety** (`/legal/*`) — privacy, terms, subscription terms, refunds, safety (drafts).

A *Product preview* bar at the top lets you view the site as a visitor, a subscribed employer or a subscribed job seeker. It sets an httpOnly cookie read on the server, and is removed once real accounts ship.

### How locking works
Pages never receive protected data unless the viewer is entitled. `src/lib/access.ts` projects every record on the server: locked views contain only category, county, experience band, employment types and verification status. `ProfileLock` blurs generic decoy content, so there is nothing real to un-blur in the DOM, page source, metadata or network responses. Tests in `tests/access.test.ts` assert this.

## Tech
Next.js 15 (App Router, TypeScript), Tailwind CSS v4, Vitest, deployed on Netlify (images via the Netlify Image CDN). Upcoming: Netlify Database (Postgres + Drizzle), Netlify Identity, Netlify Blobs (private photos), M-Pesa Daraja.

## Run locally
```bash
npm install
netlify dev        # or: npm run dev
npm test           # projection and entitlement tests
```
Copy `.env.example` to `.env` when you reach the payments milestone.

## Still to build
See [PLAN.md](./PLAN.md): accounts and database, profile editing and private photo storage, database search, M-Pesa subscriptions, vacancies/applications/messaging, verification, admin dashboard and compliance.

**Requires external setup:** Safaricom Daraja sandbox and production credentials (consumer key/secret, shortcode, passkey, public callback URL); legal review of policy drafts.

## Data protection (Kenya)
The service processes personal data of households and workers, including identity documents and information relating to children, so it falls under the Data Protection Act, 2019. Under the Data Protection (Registration of Data Controllers and Data Processors) Regulations, 2021, registration with the Office of the Data Protection Commissioner is required unless the business qualifies for the small-entity exemption — and some processing purposes require registration regardless of size. Given the volume of sensitive data, plan to **register with the ODPC before launch** and confirm with a Kenyan advocate. A Data Protection Impact Assessment is also advisable before enabling identity verification.
