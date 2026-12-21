# SYS-Arena Architecture Documentation

This documentation was generated from the repository's current source. It describes verified behavior, not an intended future state.

## Read in this order

1. [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) — runtime topology, routes, rendering, CMS, backend, forms, animations, SEO and deployment.
2. [NAVIGATION_MAP.md](NAVIGATION_MAP.md) — every implemented button/link and its actual destination.
3. [COMPONENT_ARCHITECTURE.md](COMPONENT_ARCHITECTURE.md) — component hierarchy and client/server boundaries.
4. [BACKEND_AND_DATABASE_AUDIT.md](BACKEND_AND_DATABASE_AUDIT.md) — Supabase, CMS, migrations, security, server actions and verified issues.
5. [PERFORMANCE_AUDIT.md](PERFORMANCE_AUDIT.md) — measured source evidence and prioritized recommendations.
6. [FEATURE_STATUS.md](FEATURE_STATUS.md) — implemented, partial, pending, dead and broken features.
7. [EXCALIDRAW_DRAWING_GUIDE.md](EXCALIDRAW_DRAWING_GUIDE.md) — recreate the diagrams in Excalidraw.

## Diagram sources

The repository contains complete Mermaid source for each diagram:

- [Overall system](diagrams/01-overall-system.mmd)
- [Frontend component hierarchy](diagrams/02-component-hierarchy.mmd)
- [Navigation flow](diagrams/03-navigation-flow.mmd)
- [Backend/CMS data flow](diagrams/04-cms-data-flow.mmd)
- [Progressive rendering/lazy loading](diagrams/05-progressive-rendering.mmd)
- [Landing-to-event-platform journey](diagrams/06-user-journey.mmd)

## Evidence standard

- **Verified**: directly confirmed by source, SQL or tests.
- **Partial**: code exists, but it is not wired to the current UI or is inconsistent with current data/schema.
- **Pending**: explicitly marked coming soon or placeholder.
- **Dead**: implemented code that is not imported or mounted by current routes.
- **Assumption**: deployment behavior that depends on the external Vercel/Supabase environment.

No application functionality was changed during this documentation task.

## Project facts

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4 and custom CSS variables
- Supabase public client, service-role client, CMS JSONB rows
- Resend project-inquiry email
- GSAP, ScrollTrigger and Three.js
- Vitest unit tests
- Vercel-oriented deployment
- Node.js >=22 and pnpm 9.15.9

## Primary entry points

- `src/app/layout.tsx` — root layout, fonts, metadata, preloader
- `src/app/(public)/page.tsx` — homepage section composition
- `src/app/(public)/events/page.tsx` — `/events`
- `src/app/(public)/freelance/*/page.tsx` — offer pages
- `src/lib/content/load.ts` — CMS retrieval and fallback
- `src/lib/content/schema.ts` — CMS Zod contracts
- `src/lib/content/defaults*.ts` — built-in content
- `src/app/(public)/project-actions.ts` — project inquiry server action
