# Feature Status

## Status legend

- **Implemented** — source and current route wiring verified.
- **Partial** — code exists but is incomplete or inconsistent.
- **Pending** — explicitly marked coming soon or placeholder.
- **Dead** — code exists but is not mounted/imported.
- **Broken** — source behavior contradicts schema, migration or route.

## Homepage

| Feature | Status | Evidence |
|---|---|---|
| CMS-driven section composition | Implemented | `HomePage`, `getContent`, `mergeContent` |
| Canonical section order | Implemented | `SECTION_IDS`, `orderSectionsCanonically` |
| Navbar hash navigation | Implemented | hardcoded arrays in `Navbar` |
| CMS navbar link editing | Broken | `nav.links` ignored |
| Hero title/badge CMS editing | Broken | hardcoded title; badge unused |
| Hero primary/secondary links | Implemented | `hero.primary`/`hero.secondary` |
| About section | Implemented | `About` uses CMS `about` + `intro` |
| CMS `about.body`/`imageAlt` | Partial | schema fields exist but component ignores them |
| Animated marquee | Implemented | `Marquee` |
| Services project hub | Implemented | `Services` |
| Game cards | Implemented | `Games` |
| Why Us | Implemented | `WhyUs` |
| Partners | Implemented | `Partners` |
| Team profiles | Implemented | `Team`, `MemberAvatar` |
| FAQ accordion | Implemented | `FaqAccordion` |
| Contact channels | Implemented | `Contact`, `socialLinks` |
| WhatsApp contact form | Implemented | `ContactForm` |
| Database enquiry form | Dead | `submitEnquiry` not imported |
| Back to top | Implemented | `BackToTop` |
| Scroll URL synchronization | Partial | writes hash; includes footer, can diverge from navbar |

## Events

| Feature | Status | Evidence |
|---|---|---|
| `/events` route | Implemented | `events/page.tsx` |
| Animated category page | Implemented | `EventsExperience` |
| Event category links | Implemented | `eventCategoryHref` |
| Live event listing | Dead | `UpcomingEvents` not mounted |
| Event database query | Dead | `getUpcomingEvents` not called |
| Event seat/team counting | Dead | service-role count code not called |
| Event steps | Dead | `EventSteps` only used by dead component |
| `/events` sitemap entry | Broken | sitemap omits `/events` |

## Freelance

| Feature | Status | Evidence |
|---|---|---|
| Final Year Projects page | Implemented | route + offer page |
| Landing Pages page | Implemented | route + offer page |
| Web Apps coming soon | Implemented | route + no inquiry CTA |
| Project inquiry modal | Implemented | provider + focus trap |
| Project inquiry validation | Implemented | Zod |
| Project inquiry email | Implemented | Resend |
| Project inquiry rate limit | Partial | process-local only |
| Freelancer onboarding | Pending | disabled “Coming Soon” |

## CMS

| Feature | Status | Evidence |
|---|---|---|
| Per-block schema validation | Implemented | `schemas`, `mergeContent` |
| Built-in fallback | Implemented | `DEFAULT_CONTENT` |
| Missing-section insertion | Implemented | `placeNewSections` |
| Team profile normalization | Implemented | `ensure...` functions |
| `intro` CMS editing | Broken | key constraint omits `intro` |
| `faq` CMS editing | Broken | key constraint omits `faq` |
| CMS navbar editing | Broken | component ignores `nav.links` |
| CMS hero title/badge | Broken | component ignores fields |

## Privacy and consent

| Feature | Status | Evidence |
|---|---|---|
| Cookie consent UI | Not implemented | no cookie/consent code found |
| Analytics/tracking | Not implemented | no tracker code found |
| Consent enforcement | Not applicable currently | no tracker to gate |
| Future consent architecture | Pending | no implementation |

## Animations and rendering

| Feature | Status | Evidence |
|---|---|---|
| GSAP hero reveal | Implemented | `Hero` |
| Three.js hero logo | Implemented | dynamic `HeroScene` |
| WebGL fallback | Implemented | static logo fallback |
| ScrollTrigger gallery | Implemented | `ServicesGallery` |
| Reveal IntersectionObserver | Implemented | `Reveal` |
| Hero visibility render gating | Implemented | `HeroScene` |
| Reduced-motion handling | Implemented | matchMedia checks |
| Fixed preloader delay | Partial | 1.5-second minimum |
| Theme toggle | Dead | `ThemeToggle` not mounted |

## Testing

| Area | Status | Evidence |
|---|---|---|
| Content schema/fallback tests | Implemented | `tests/content*.test.ts` |
| Inquiry validation tests | Implemented | `tests/enquiry.test.ts` |
| Project action/email tests | Implemented | `tests/project-*.test.ts` |
| Theme contrast tests | Implemented | `tests/theme-contrast.test.ts` |
| Component/browser tests | Missing | no component/e2e framework |
| Supabase integration tests | Missing | mocks only for content load |
| Event database query tests | Missing | `getUpcomingEvents` not tested |
| Accessibility automated tests | Missing | no axe/playwright test |
| Cookie consent tests | Not applicable | no consent implementation |

## Broken or incomplete source details

1. `Navbar` ignores `nav.links`.
2. `Hero` ignores `hero.title` and `hero.badge`.
3. `About` ignores `about.body` and `about.imageAlt`.
4. `cms_content` key constraint omits `intro` and `faq`.
5. `HomePage` maps `events` to `null`; `#events` is the marquee.
6. `UpcomingEvents` and `getUpcomingEvents` are dead.
7. `sitemap.ts` omits `/events`.
8. `README`/`.env.example` are inconsistent about contact form and Resend setup.
