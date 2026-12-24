# Navigation Map

This map records current source behavior. It does not describe a proposed navigation system.

## Homepage anchors

| UI | Source | Actual destination |
|---|---|---|
| Logo | `components/landing/logo.tsx` | `/` |
| Home | `components/landing/navbar.tsx` | `/#home` |
| About Us | `navbar.tsx` | `/#about` |
| Freelance | `navbar.tsx` | `/#freelance` |
| Games | `navbar.tsx` | `/#games` |
| Our Team | `navbar.tsx` | `/#team` |
| Contact Us | `navbar.tsx` | `/#contact` |
| Navbar CTA | `navbar.tsx` | `nav.cta.href`; default `https://event.sys-arena.co.in` |

The navbar uses hardcoded arrays. `nav.links` from CMS is ignored.

## Section IDs

| Section ID | Component | Current behavior |
|---|---|---|
| `#main` | `HomePage` | skip-link target |
| `#home` | `Hero` | hero |
| `#about` | `About` | visible and navbar-mapped |
| `#what-is` | `Intro` | normally hidden by layout |
| `#freelance` | `Services` | visible and navbar-mapped |
| `#offers` | `ServicesGallery` | nested inside About |
| `#events` | `Marquee` | actual event hash target; `SECTIONS.events` renders null |
| `#games` | `Games` | game cards |
| `#why` | `WhyUs` | visible and navbar-mapped |
| `#partners` | `Partners` | no section id; only heading id `partners-title` |
| `#team` | `Team` | visible and navbar-mapped |
| `#faq` | `Faq` | FAQ |
| `#cta` | `CtaBand` | CTA band |
| `#contact` | `Contact` | visible and navbar-mapped |
| `#footer` | `Footer` | tracked by `ScrollUrlSync` but not navbar-mapped |

`#marquee` is a div id inside `Marquee`; it is not the primary navbar target.

## Events/subpage navbar

| UI | Source | Actual destination |
|---|---|---|
| Home | `navbar.tsx` | `/#home` |
| About Us | `navbar.tsx` | `/#about` |
| Freelance | `navbar.tsx` | `/#freelance` |
| Events | `navbar.tsx` | `/events` |
| Our Team | `navbar.tsx` | `/#team` |
| Contact Us | `navbar.tsx` | `/#contact` |
| CTA | `navbar.tsx` | `nav.cta.href` |

## Homepage section CTAs

| UI | Source | Actual destination |
|---|---|---|
| Hero primary | `hero.tsx` | `hero.primary.href`; default `#events` |
| Hero secondary | `hero.tsx` | `hero.secondary.href`; default `#games` |
| About “See Upcoming Events” | `about.tsx` | `intro.cta.href`; default event platform |
| Intro CTA | `intro.tsx` | `intro.cta.href`; default event platform |
| Partners CTA | `partners.tsx` | `partners.cta.href`; default `#contact` |
| FAQ WhatsApp | `faq.tsx` | `site.whatsappHref`; default `https://wa.me/917751061743` |
| FAQ Send a message | `faq.tsx` | `#contact` |
| CTA primary | `cta-band.tsx` | `cta.primary.href`; default event platform |
| CTA secondary | `cta-band.tsx` | `cta.secondary.href`; default `#contact` |
| Back to top | `back-to-top.tsx` | scrolls to top and focuses `#main` |

## About service gallery

`ServicesGallery` uses `eventCategoryHref(title)`:

| Card title | Destination |
|---|---|
| Esports Tournaments | `https://event.sys-arena.co.in/esports` |
| Online Gaming | `https://event.sys-arena.co.in/esports` |
| Hackathons | `https://event.sys-arena.co.in/events` |
| Technology Fests | `https://event.sys-arena.co.in/events` |
| Workshops | `https://event.sys-arena.co.in/events` |
| Seminars & Webinars | `https://event.sys-arena.co.in/events` |
| Online & On-Ground | `https://event.sys-arena.co.in/events` |

The gallery currently derives these titles from `intro.points`.

## Services hub

| Card | Destination |
|---|---|
| Esports & Daily Games | `https://event.sys-arena.co.in/esports` |
| Events & Hackathons | `https://event.sys-arena.co.in/events` |
| Workshops & Seminars | `https://event.sys-arena.co.in/events` |
| Event Management | `https://event.sys-arena.co.in/community` |
| Final Year Projects | `/freelance/final-year-projects` |
| Landing Pages | `/freelance/landing-pages` |
| Web Apps | `/freelance/web-apps` |

“Start Your Project” opens `ProjectInquiryModalProvider`; it does not navigate.

## `/events` category cards

`EventsExperience` uses `eventCategoryHref(title, href)`. Current CMS event items have explicit href values:

| Card | Destination |
|---|---|
| Esports & Daily Games | event platform `/esports` |
| Events & Hackathons | event platform `/events` |
| Workshops & Seminars | event platform `/events` |
| Event Management | event platform `/community` |

The `/events` route does not render event cards or fetch live events.

## Freelance offer pages

| UI | Actual destination/behavior |
|---|---|
| Back to Freelance Project Hub | `/#freelance` |
| Start Your Project | opens modal |
| Explore the Project Hub | `/#freelance` |
| Web Apps CTA | no CTA; coming-soon state |

## Contact and footer

| UI | Destination |
|---|---|
| Email channel | `mailto:<site.email>` when configured |
| WhatsApp channel | `site.whatsappHref` |
| Social channel | CMS social URL |
| Contact form submit | opens WhatsApp with prefilled message |
| Footer WhatsApp | `site.whatsappHref` |
| Footer link with `#...` on non-home route | `/<hash>` |
| Footer CMS links | `footer.columns[].links[].href` |

## UI controls and non-navigation buttons

| Control | Behavior |
|---|---|
| Navbar menu button | toggles mobile menu; Escape closes it |
| FAQ question button | toggles one accordion answer; closed answers remain in HTML |
| Founder profile card | flips front/back; keyboard activation moves focus to the opposite face |
| Tech profile card | flips profile summary/details; LinkedIn link is shown on the front |
| Crew profile card | flips front/back; Instagram link is shown on the back |
| Project modal close | closes modal, resets form session, restores trigger focus |
| Contact form submit | validates browser-side, opens WhatsApp in a new tab |
| Project inquiry submit | calls `submitProjectInquiry`, validates, rate-limits and sends Resend email |
| Back to top | scrolls to top and focuses `#main` |
| Services “Start Your Project” | opens project inquiry modal |
| Freelancer “Coming Soon” | disabled button, no destination |
| Theme toggle | implemented in `ThemeToggle`, but not mounted by current routes |

## Team profile destinations

| Profile control | Actual destination |
|---|---|
| Founder `member.link` | external profile URL |
| Tech LinkedIn link | hardcoded LinkedIn URL for Nikita, Subham, Pratikhya and Divyakant |
| Ambassador Instagram link | `member.link` |
| Crew Instagram link | `member.link` |
| General `NameAndLink` | `member.link` |

## Navigation defects

1. `nav.links` is ignored. CMS label/href edits do not change the navbar.
2. `Hero.title` and `Hero.badge` are not rendered; the title is hardcoded.
3. `ScrollUrlSync` includes `footer[id]`, so it can write `#footer`; the navbar does not map footer.
4. The homepage `#events` target is the marquee, while `SECTIONS.events` renders `null`.
5. `/events` is absent from `src/app/sitemap.ts`.

The complete flow source is [diagrams/03-navigation-flow.mmd](diagrams/03-navigation-flow.mmd).
