# SYS-Arena System Architecture

## 1. Executive summary

SYS-Arena is a server-rendered marketing and lead-generation site. The homepage is composed from CMS-controlled blocks, while routes for events and freelance offers use the same content store and shared navigation/footer. The event registration platform is external at `https://event.sys-arena.co.in`; this repository does not implement event registration.

The current application has:

- one homepage with dynamically ordered/visible CMS sections;
- `/events`, which is a category-entry page rather than an event listing;
- `/freelance/final-year-projects`, `/freelance/landing-pages`, `/freelance/web-apps`;
- server actions for project inquiries and a legacy enquiry action;
- Supabase CMS reads and public enquiry insert;
- Resend email delivery for project inquiries;
- WhatsApp handoff from the contact form;
- GSAP/ScrollTrigger, Three.js, IntersectionObserver and pointer effects;
- no API route handlers and no cookie-consent implementation.

## 2. Runtime topology

```mermaid
flowchart LR
  Visitor --> Browser
  Browser -->|HTTPS| Vercel
  Vercel --> NextJS[Next.js App Router]
  NextJS -->|cms_content| Supabase
  NextJS -->|Server Actions| Resend
  Browser -->|WhatsApp URL| WhatsApp
  Browser -->|external links| EventPlatform[event.sys-arena.co.in]
```

The complete source is [diagrams/01-overall-system.mmd](diagrams/01-overall-system.mmd).

## 3. Routes and render model

| Route | Source | Behavior |
|---|---|---|
| `/` | `src/app/(public)/page.tsx` | CMS content, canonical section order, `revalidate = 300`, organization JSON-LD |
| `/events` | `src/app/(public)/events/page.tsx` | CMS content, animated category cards, `revalidate = 300` |
| `/freelance/final-year-projects` | `.../final-year-projects/page.tsx` | inquiry-enabled offer page |
| `/freelance/landing-pages` | `.../landing-pages/page.tsx` | inquiry-enabled offer page |
| `/freelance/web-apps` | `.../web-apps/page.tsx` | coming-soon page, no inquiry button |
| `/manifest.webmanifest` | `src/app/manifest.ts` | PWA manifest |
| `/robots.txt` | `src/app/robots.ts` | allow all, sitemap URL |
| `/sitemap.xml` | `src/app/sitemap.ts` | home + freelance routes |

There are no `route.ts` API handlers. Server actions live in `src/app/(public)/actions.ts` and `project-actions.ts`.

## 4. Homepage composition

`HomePage` calls `getContent()`, canonicalizes `content.layout.sections`, removes duplicates, and renders each section through `SECTIONS`.

Important verified behavior:

- `events` is mapped to `null`; the animated marquee is the actual `#events` section.
- `intro` is normally hidden by layout visibility, but `About` consumes `content.intro`.
- `sectionIsVisible` forces hero, about, services, events, why, team and contact visible.
- `orderSectionsCanonically` uses `SECTION_IDS`.
- `ScrollUrlSync` writes hashes through `history.replaceState`.

The component hierarchy source is [diagrams/02-component-hierarchy.mmd](diagrams/02-component-hierarchy.mmd).

## 5. CMS and content architecture

`getContent()`:

1. creates a public Supabase client;
2. selects `key, data` from `cms_content`;
3. calls `mergeContent`;
4. falls back to `DEFAULT_CONTENT` for missing/invalid blocks or request failures.

`mergeContent` validates each block independently with Zod. It also normalizes selected team profiles and inserts missing layout sections. `DEFAULT_CONTENT` is assembled from `defaults-top`, `defaults-intro`, `defaults-services`, `defaults-middle`, `defaults-bottom`, `defaults-faq` and `defaults-team`.

Verified CMS mismatch:

- `src/lib/content/schema.ts` has `intro` and `faq`.
- `supabase/migrations/20261217010000_cms_content.sql` key constraint omits both.
- later SQL updates `key = 'intro'` but does not insert an intro row.
- therefore the database cannot store new intro/faq rows under the current constraint.

## 6. Navigation

The navbar has hardcoded link arrays:

- home: `/#home`, `/#about`, `/#freelance`, `/#games`, `/#team`, `/#contact`;
- events/subpage: `/#home`, `/#about`, `/#freelance`, `/#games`, `/#team`, `/#contact`.

`nav.links` from CMS is not used. Only `nav.cta.href` is read. This means CMS changes to navbar labels/destinations do not affect navigation.

The complete actual mapping is in [NAVIGATION_MAP.md](NAVIGATION_MAP.md). Navigation flow source is [diagrams/03-navigation-flow.mmd](diagrams/03-navigation-flow.mmd).

## 7. Forms and backend

### Project inquiry

`ProjectInquiryForm` calls `submitProjectInquiry` through `useActionState`.

- honeypot check;
- IP-based in-memory rate limit, five submissions per ten minutes;
- Zod validation;
- Resend email with `EMAIL_FROM`, `ADMIN_EMAIL`, `RESEND_API_KEY`;
- recoverable error state and field-value refill.

The limiter is process-local. It is not distributed across serverless instances.

### Contact form

`ContactForm` performs browser-side validation and opens `https://wa.me/917751061743` with a prefilled message. It does not call Supabase or a server action.

### Legacy enquiry action

`src/app/(public)/actions.ts` and `src/lib/enquiry.ts` implement Supabase insertion. No current component imports `submitEnquiry`, so this path is dead. The database migration permits anonymous insert only.

## 8. Animations and progressive rendering

- `Hero` uses GSAP reveal animations.
- `HeroScene` is dynamically imported with `ssr:false`, uses Three.js and GSAP ticker.
- `ServicesGallery` uses GSAP ScrollTrigger to pin and horizontally move cards.
- `Services` uses GSAP ScrollTrigger for panel reveal.
- `EventsExperience` uses GSAP for reveal and floating motion.
- `Reveal` uses IntersectionObserver.
- `CountUp` uses IntersectionObserver.
- `ScrollUrlSync` uses IntersectionObserver.
- `HeroScene` uses IntersectionObserver to stop rendering off-screen.
- `SpotlightTracker` and `SmokeCursor` use pointer listeners.

The progressive-rendering source is [diagrams/05-progressive-rendering.mmd](diagrams/05-progressive-rendering.mmd).

## 9. Performance architecture

Verified positive patterns:

- server-rendered page shell;
- CMS React cache and 300-second revalidation;
- dynamic import for HeroScene;
- HeroScene ticker starts/stops with visibility;
- static logo fallback;
- reduced-motion checks;
- local optimized Next/Image images.

Verified bottlenecks:

- preloader enforces a 1.5-second minimum on every route;
- the homepage hydrates many global client components;
- `ServicesGallery` is a full-height pinned ScrollTrigger section;
- `SmokeCursor`, `SpotlightTracker`, navbar and scroll sync each attach listeners;
- several large profile images are 0.5–10 MB before Next optimization;
- `HeroScene` and GSAP are client-side dependencies;
- `UpcomingEvents` is dead, so event DB loading is not currently incurred.

See [PERFORMANCE_AUDIT.md](PERFORMANCE_AUDIT.md).

## 10. Security and privacy

Verified controls:

- CMS Zod validation and per-block fallback;
- URL allowlist for CMS links;
- HTML escaping in project inquiry email;
- honeypot and rate limiting for project inquiries;
- RLS insert-only policy for enquiries;
- service-role key is server-only;
- public Supabase key is browser-safe.

Verified gaps:

- no cookie-consent component or consent state exists;
- no analytics/tracker implementation is present, so current cookie enforcement is not applicable;
- project inquiry rate limiting is process-local;
- IP header trust depends on deployment proxy configuration;
- CMS public read is intentionally public;
- `cms_content` key constraint does not match current schema.

## 11. SEO and deployment

- root metadata and per-route metadata;
- organization and FAQ JSON-LD;
- canonical URLs;
- sitemap and robots;
- PWA manifest;
- Vercel-oriented Next config.

Verified SEO gap: `src/app/sitemap.ts` omits `/events`, although `/events` has canonical metadata.

Deployment requires:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `ADMIN_EMAIL`

The README currently documents only the three Supabase values, not the Resend variables.
