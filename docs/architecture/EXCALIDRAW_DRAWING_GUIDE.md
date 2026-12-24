# Excalidraw Architecture Drawing Guide

No Excalidraw MCP integration or export tool is available in this environment. The complete Mermaid source is provided in `diagrams/`; use this guide to recreate the diagrams in Excalidraw.

## 1. Canvas setup

- Canvas: 2400 x 1400 px
- Grid: 20 px
- Font: Arial or Virgil
- Palette:
  - dark navy `#071522`
  - teal `#55B9AC`
  - gold `#C99570`
  - off-white `#F0F5F1`
  - muted `#ADBEC1`
  - red `#D05A5A` for issues

Use rounded rectangles for systems, cylinders for databases, diamonds for decisions, and arrows for data/control flow.

## 2. Diagram 1 — Overall system

Create one large swimlane:

1. Visitor
2. Browser / client components
3. Vercel / Next.js
4. Supabase
5. External services

Nodes:

- Visitor
- Browser
- Vercel
- Next.js App Router
- Server Actions
- `cms_content`
- event tables
- service-role count client
- Resend
- WhatsApp
- event platform

Arrows:

- visitor -> browser -> Vercel -> Next.js;
- Next.js -> `cms_content` for content;
- server action -> Resend for project inquiry;
- browser -> WhatsApp for contact form;
- browser -> event platform for external navigation;
- event tables -> service-role count client only in the unused event-list path.

Mark the event-list path with dashed lines and a label: “Implemented but not mounted”.

## 3. Diagram 2 — Component hierarchy

Create a top-to-bottom tree:

- RootLayout
- Preloader
- HomePage
- Navbar
- main
- Footer
- BackToTop
- SpotlightTracker
- SmokeCursor

Under `main`, create section nodes:

- Hero -> HeroScene
- Intro
- Marquee
- Services -> ProjectInquiryModalProvider -> ProjectInquiryForm
- Games
- WhyUs
- Partners
- About -> ServicesGallery
- Team -> MemberAvatar
- Faq -> FaqAccordion
- CtaBand
- Contact -> ContactForm

Use a red badge for `Intro` “normally hidden” and `events` “renders null”.

## 4. Diagram 3 — Navigation flow

Create a left-to-right flow:

1. `/`
2. hash navigation
3. route navigation
4. external navigation
5. modal

Hash nodes:

- `#home`
- `#about`
- `#freelance`
- `#events` -> marquee
- `#team`
- `#contact`

Route nodes:

- `/freelance/final-year-projects`
- `/freelance/landing-pages`
- `/freelance/web-apps`

External nodes:

- event platform
- WhatsApp
- social profiles

Add issue badges:

- `nav.links` ignored;
- `/events` omitted from sitemap;
- footer can write `#footer`.

## 5. Diagram 4 — Backend/CMS data flow

Create:

- built-in defaults
- Zod schemas
- `mergeContent`
- Supabase `cms_content`
- `getContent`
- React cache / fetch revalidate
- metadata
- page components
- fallback branch

Show the fallback branch as a red arrow:

- missing/invalid block -> built-in block.

Add a warning box:

- key constraint omits `intro` and `faq`.

## 6. Diagram 5 — Progressive rendering

Create a timeline:

1. server-rendered shell
2. preloader
3. hydration
4. dynamic HeroScene chunk
5. IntersectionObserver reveals
6. GSAP/ScrollTrigger
7. pointer effects

Add a red “1.5-second minimum” badge to the preloader.

## 7. Diagram 6 — User journey

Create a journey with:

- Discover
- Navigate
- Choose category
- Continue to event platform
- Register
- Track registration

Add a dashed note:

- `/events` is category entry, not live event listing.

## 8. Excalidraw export

If you later gain Excalidraw integration:

1. create a frame per diagram;
2. export each frame as SVG or PNG;
3. save the editable source as `docs/architecture/architecture.excalidraw`;
4. add a README link to the file.

Until then, use the `.mmd` files as the canonical source.

## 9. Mermaid verification

Paste each `.mmd` file into Mermaid Live Editor or a Mermaid-capable Markdown renderer. Verify:

- no syntax errors;
- arrow labels render;
- journey syntax renders;
- all source files are linked from the architecture README.
