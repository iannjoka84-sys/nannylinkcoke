# AGENTS.md

NannyLink Kenya — Next.js 15 App Router + TypeScript + Tailwind v4 on Netlify. **Continue from [PLAN.md](./PLAN.md)**; milestone 1 (product surface) is done.

## Layout
- `src/app/` — routes. Server components by default; client components live next to their page (`RegisterForm.tsx`, `CheckoutForm.tsx`, `LoginForm.tsx`).
- `src/app/preview/route.ts` — sets the product-preview cookie. Delete in milestone 2.
- `src/components/` — shared UI. `ProfileLock` is the single lock/blur component (card and page variants).
- `src/lib/fixtures.ts` — ALL stub data (caregivers, jobs, plans). Swap for Netlify Database queries.
- `src/lib/viewer.ts` — `getViewer()` stub + the entitlement rules (`hasActiveEntitlement`, `canViewNannies`, `canViewEmployers`). Replace `getViewer()` with real session/subscription lookup; keep the rule functions.
- `src/lib/access.ts` — server-side projections and search. Every page reads data only through here.
- `tests/` — Vitest; `access.test.ts` guards that locked views contain no protected fields.

## Rules that must not regress
- Never pass a full record to a component for a non-entitled viewer. Project first, in `access.ts`.
- Locked UI renders decoy content (`DecoyLines`, silhouette `Avatar`) — never real data under the blur.
- Page metadata for profiles/vacancies is generated from the visitor projection only.
- Entitlement = verified payment + status `active` + not expired + not suspended + correct role. Check on every request; never trust the client.
- Employers unlock caregivers; job seekers unlock employers/vacancies.

## Conventions
- Theme tokens in `src/app/globals.css` (`navy-*`, `teal-*`, `mist`, `line`; `.btn-*`, `.field`, `.card`, `.chip`). Fonts: Plus Jakarta Sans (body), Fraunces (display).
- Images in `public/img`, always served through `/.netlify/images?url=…&w=…&fm=webp`.
- Search state lives in URL query params (GET forms), parsed via `src/lib/params.ts`.
- Persistence must use Netlify primitives (Netlify Database, Blobs, Identity) — see PLAN.md platform decisions.
