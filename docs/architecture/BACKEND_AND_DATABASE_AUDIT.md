# Backend and Database Audit

## 1. Backend surface

There are no Next.js API route handlers. Backend behavior is implemented through:

- `src/lib/content/load.ts`
- `src/lib/supabase.ts`
- `src/lib/supabase/admin.ts`
- `src/app/(public)/actions.ts`
- `src/app/(public)/project-actions.ts`
- `src/lib/project-inquiry-mailer.ts`
- `src/lib/resend-client.ts`

## 2. Supabase public client

`getSupabase(revalidateSeconds?)`:

- requires `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`;
- disables auth persistence;
- optionally adds Next fetch revalidation.

The public client reads CMS content and, in the legacy action, inserts enquiries.

## 3. CMS data flow

`getContent`:

- React `cache` deduplicates within a render;
- public Supabase client with 300-second fetch revalidation;
- per-block Zod validation;
- built-in fallback for missing/invalid rows;
- warnings/errors for degraded mode.

Complete source: [diagrams/04-cms-data-flow.mmd](diagrams/04-cms-data-flow.mmd).

## 4. Verified backend issues

### P0 — CMS key constraint does not match current schema

Evidence:

- `src/lib/content/schema.ts` declares `intro` and `faq`.
- `supabase/migrations/20261217010000_cms_content.sql` allowed keys omit both.
- `20261224110000_brand_ambassadors_and_about_stats.sql` updates `key='intro'` but does not insert.

Impact:

- intro/faq cannot be added through normal CMS insert;
- CMS editing of those blocks is impossible under the current constraint;
- fallback behavior masks this mismatch.

Recommended solution:

- create a new migration that updates the key check constraint to include `intro` and `faq`;
- insert/seed those rows if desired;
- verify the current live schema before applying.

Do not edit historical migrations.

### P1 — CMS navigation and hero fields are not wired

Evidence:

- `Navbar` uses hardcoded `NAV_LINKS` and `EVENTS_NAV_LINKS`.
- `Hero` hardcodes the title and ignores `hero.title`/`hero.badge`.
- `About` ignores `about.body` and `about.imageAlt`.

Impact:

- CMS edits appear successful in database but do not change UI;
- onboarding developers may misdiagnose CMS as broken.

Recommended solution:

- either wire every CMS field to the component or remove unused schema fields;
- define a single navigation source and use it in both desktop/mobile.

### P1 — Event listing implementation is disconnected

Evidence:

- `UpcomingEvents` queries `getUpcomingEvents`;
- `HomePage.SECTIONS.events` is `null`;
- `/events` renders `EventsExperience`, not `UpcomingEvents`.

Impact:

- live event database loading is not used;
- `getUpcomingEvents`, `EventSteps`, `SAMPLE_EVENTS` and event-table counting are dead.

Recommended solution:

- decide whether `/events` should list live events;
- if yes, mount `UpcomingEvents` or create an explicit live-events section;
- otherwise remove dead event-list code or document it as reserved.

### P1 — Project inquiry rate limit is process-local

Evidence:

- `isEnquiryRateLimited` stores attempts in an in-memory `Map`.
- `project-actions.ts` uses this limiter.

Impact:

- serverless instances have independent limits;
- limits reset on cold start;
- distributed abuse can bypass the limit.

Recommended solution:

- use a shared rate-limit store or edge/provider limit;
- retain hash-only identifiers.

### P2 — IP header trust is deployment-dependent

Evidence:

- `project-actions.ts` trusts `x-real-ip`, then the first `x-forwarded-for` value.

Impact:

- a spoofed header may skew rate-limit accounting if the proxy does not sanitize it.

Recommended solution:

- verify Vercel/proxy header behavior;
- use platform-provided client IP when available;
- fail closed or use a neutral key for untrusted headers.

### P2 — Legacy enquiry action is disconnected

Evidence:

- `submitEnquiry` is not imported by current components;
- `ContactForm` opens WhatsApp.

Impact:

- the server action and database enquiry path are not exercised;
- no current UI tests the RLS insert path.

Recommended solution:

- remove dead code or explicitly rewire a form;
- if retained, add rate limiting and integration tests.

## 5. Database migration audit

### `enquiries`

- anonymous insert only;
- RLS policy requires `source='landing'` and `handled=false`;
- later migration makes phone nullable and adds subject/inquiry_type;
- current `ContactForm` does not write to this table.

### `cms_content`

- public read;
- JSONB object size/shape checks;
- key constraint does not match current schema;
- seed migration is historical and intentionally not regenerated;
- later migrations update rows directly.

### Removed owner/login tables

- `20261218020000_remove_owner_signin.sql` removes owner/login structures.
- current source has no owner sign-in UI.

## 6. Security controls

Verified:

- service-role key is server-only;
- public Supabase key is browser-safe;
- CMS URL validation restricts protocols;
- project inquiry email HTML escapes untrusted content;
- project inquiry honeypot and rate limiter exist;
- enquiry RLS grants insert columns only.

Not implemented:

- cookie consent;
- analytics/tracking;
- distributed rate limiting;
- automated database migration drift check.

## 7. Environment

Required for current features:

- Supabase public URL/key;
- service-role key for event seat counts (only if event listing is mounted);
- Resend API key, sender and admin recipient for project inquiries.

The README currently documents only Supabase setup. The Resend variables are present in `.env.example` but not explained in README.
