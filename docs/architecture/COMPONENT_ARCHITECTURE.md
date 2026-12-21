# Component Architecture

## 1. Server/client boundary

`src/app/layout.tsx` is a server component that renders `Preloader`, which is a client component. The public page is server-rendered and composes server components plus client components.

`HomePage` server component:

- calls `getContent`;
- computes section order;
- renders `Navbar`, sections, `Footer`, `BackToTop`, `SpotlightTracker`, `SmokeCursor`.

Client components are used for interactions, animations, browser APIs and form state.

## 2. Homepage hierarchy

```mermaid
flowchart TD
  RootLayout --> Preloader
  RootLayout --> HomePage
  HomePage --> Navbar
  HomePage --> Main
  HomePage --> Footer
  Main --> Hero
  Main --> Intro
  Main --> Marquee
  Main --> Services
  Main --> Games
  Main --> WhyUs
  Main --> Partners
  Main --> About
  Main --> Team
  Main --> Faq
  Main --> CtaBand
  Main --> Contact
```

Complete source: [diagrams/02-component-hierarchy.mmd](diagrams/02-component-hierarchy.mmd).

## 3. Component responsibilities

### Global

- `Preloader` — full-screen loading state, minimum visible time, fonts/load wait.
- `Navbar` — fixed link arrays, active section tracking, mobile menu, scroll progress.
- `Logo` — home link.
- `Footer` — CMS columns, WhatsApp and social links.
- `BackToTop` — scroll visibility and focus restoration.
- `SpotlightTracker` — pointer glow and tilt variables.
- `SmokeCursor` — custom cursor/trail.
- `ScrollUrlSync` — hash synchronization.

### Homepage sections

- `Hero` — content and GSAP reveal; dynamic `HeroScene`.
- `HeroScene` — Three.js logo, WebGL fallback, visibility rendering.
- `Intro` — “What is SYS-Arena?” points; normally hidden.
- `Marquee` — actual `#events` section.
- `Services` — client/project hub, inquiry modal, GSAP reveal.
- `Games` — static game cards and local artwork.
- `WhyUs` — four reasons.
- `Partners` — college/brand offers.
- `About` — uses `about` and `intro`; service gallery and stats.
- `ServicesGallery` — GSAP ScrollTrigger horizontal gallery.
- `Team` — founder, tech, media, editor, anchor and ambassador cards.
- `Faq` — FAQ accordion and FAQPage JSON-LD.
- `CtaBand` — primary/secondary actions.
- `Contact` — channels plus WhatsApp contact form.

## 4. Client component details

| Component | Browser APIs / behavior |
|---|---|
| `Hero` | GSAP, matchMedia |
| `HeroScene` | Three.js, WebGL, ResizeObserver, IntersectionObserver, GSAP ticker |
| `Reveal` | IntersectionObserver |
| `CountUp` | IntersectionObserver, requestAnimationFrame |
| `Navbar` | scroll/resize listeners, requestAnimationFrame |
| `ScrollUrlSync` | IntersectionObserver, history.replaceState |
| `Services` | GSAP/ScrollTrigger |
| `ServicesGallery` | GSAP/ScrollTrigger, ResizeObserver-like window resize |
| `EventsExperience` | GSAP, matchMedia |
| `ProjectInquiryModalProvider` | focus trap, scroll lock, restore focus |
| `ProjectInquiryForm` | `useActionState`, server action |
| `ContactForm` | browser validation, `window.open` |
| `SmokeCursor` | pointer events, animationend |
| `SpotlightTracker` | pointermove, requestAnimationFrame |
| `BackToTop` | scroll listener, requestAnimationFrame |

## 5. Component reuse

- `Button` / `buttonVariants` — shared Tailwind/CVA button styles.
- `Card`, `Input`, `Textarea` — shared primitives.
- `ContentIcon` — CMS icon-name mapping.
- `RichTitle` — `*highlight*` text parsing.
- `SectionHeading` / `SectionLabel` — section typography.
- `Reveal` — shared scroll reveal.
- `MemberAvatar` — photo/initial fallback.
- `SocialIcons` / `InstagramIcon` — brand icons.

## 6. Dead or disconnected components

- `UpcomingEvents` — implemented, but not imported by the homepage or `/events`.
- `EventSteps` — only used by `UpcomingEvents`.
- `ThemeToggle` — implemented, but not mounted.
- `theme.ts` — storage constants not used by current UI.
- `submitEnquiry` — server action not used by current contact form.
- `enquiry.ts` — validation is not used by current UI.
- `actions.ts` — no current component import.

## 7. CMS field usage

Verified ignored fields:

- `hero.title` — hardcoded title in `Hero`.
- `hero.badge` — not rendered.
- `about.body` — not rendered; `About` uses `intro.intro`.
- `about.imageAlt` — hardcoded logo alt.
- `nav.links` — ignored by `Navbar`.

These are source-level inconsistencies, not assumptions.
