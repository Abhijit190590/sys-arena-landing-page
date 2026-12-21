# Performance Audit

## 1. Method

This audit is based on source behavior and public asset sizes. It is not a browser Lighthouse trace. Recommendations are ranked by likely impact and implementation risk.

## 2. Critical bottlenecks

### P0 — Forced 1.5-second preloader

Evidence:

- `Preloader` sets `MIN_VISIBLE_MS = 1500`.
- it waits for load and fonts, then keeps the preloader for the remaining minimum.
- it is mounted by `RootLayout` on every route.

Impact:

- blocks interaction and content for at least 1.5 seconds;
- applies even when the page is ready;
- reduced-motion only changes exit duration, not minimum display time.

Recommendation:

- remove the fixed minimum or reduce it dramatically;
- use real readiness and a short optional exit;
- skip the preloader for repeat visits or routes with no first-load need.

### P0 — Oversized profile images

Evidence:

`public/profile-picture` contains source files including:

- `priyanshu-rath.jpg` ~10.3 MB;
- `kshitiz-kumar.jpg` ~5.0 MB;
- `priya-mohapatra.jpg` ~2.0 MB;
- `shantanu-das.jpeg` ~1.5 MB;
- `divyakant-pradhan.jpeg` ~1.3 MB.

Impact:

- large source bytes can dominate initial/team-section network usage;
- Next/Image optimization helps delivery but source assets remain expensive to process and deploy.

Recommendation:

- convert to WebP/AVIF;
- crop to 400–800 px square;
- target 50–150 KB per portrait;
- preserve original files outside the public build only if needed.

### P1 — Homepage hydrates many global effects

Evidence:

- `HomePage` mounts `BackToTop`, `SpotlightTracker`, `SmokeCursor`;
- `Navbar`, `Reveal`, `Hero`, `Services`, `ServicesGallery`, `Team`, `ContactForm` also hydrate.

Impact:

- more JavaScript and listeners than a static marketing shell;
- pointer and scroll effects run across the page.

Recommendation:

- keep only the necessary effects;
- lazy-load pointer effects after first interaction or on fine-pointer devices;
- use CSS for static reveal/hover where possible;
- gate `SmokeCursor`/spotlight by device capability before loading.

### P1 — ScrollTrigger pinning and global listeners

Evidence:

- `ServicesGallery` pins an entire section and moves a track;
- `Services` uses ScrollTrigger;
- `Navbar`, `BackToTop`, `ScrollUrlSync`, `SpotlightTracker`, `SmokeCursor` attach listeners.

Impact:

- scroll-frame work and compositor layers;
- pinning can cause layout/scroll jank on mobile;
- multiple independent observers/listeners.

Recommendation:

- keep horizontal gallery on desktop only;
- use native horizontal scrolling on mobile;
- use a single scroll coordinator for navbar/hash/back-to-top;
- avoid `ScrollTrigger.refresh()` on every resize where possible.

### P1 — Three.js HeroScene bundle and render loop

Evidence:

- `Hero` dynamically imports `HeroScene`;
- `HeroScene` loads Three.js and a texture;
- GSAP ticker renders while visible.

Impact:

- large client chunk compared with static logo;
- WebGL initialization and texture load on first view;
- ticker work while visible.

Recommendation:

- keep static fallback as LCP;
- preload only if HeroScene is essential;
- consider CSS/SVG animation for the logo;
- keep visibility gating and reduced-motion behavior.

## 3. Medium-priority improvements

### Avoid unnecessary work

- `ThemeToggle` is dead; remove or mount it.
- `UpcomingEvents` is dead; remove or mount it.
- `actions.ts`/`enquiry.ts` are dead; remove or wire them.
- `Hero.title` and `Hero.badge` are ignored; remove or render them.

### CMS request behavior

- `getContent` uses React cache and 300-second fetch revalidation.
- all CMS blocks are fetched together.
- if the Supabase request is slow, server rendering waits.

Recommendation:

- keep fallback;
- consider a CDN/cache strategy and request timeout;
- monitor CMS latency.

### Font loading

- `next/font/google` loads Playfair, Manrope and JetBrains Mono.
- `Preloader` waits for `document.fonts.ready`.

Recommendation:

- keep font display swap;
- preload only the critical font if needed;
- avoid making preloader wait for all fonts.

### Image delivery

- `Next/Image` is used for local assets.
- `ServicesGallery` marks first two cards `priority`.
- team portraits use `sizes`.

Recommendation:

- verify generated AVIF/WebP sizes;
- remove `priority` from below-fold gallery cards;
- use explicit dimensions and modern formats.

## 4. Priority order

1. Remove/reduce the fixed preloader delay.
2. Compress and resize team portraits.
3. Reduce homepage client hydration and pointer effects.
4. Replace or simplify ScrollTrigger-heavy gallery behavior.
5. Decide and optimize the Three.js hero.
6. Remove dead code and ignored CMS fields.
7. Add browser-level performance monitoring.

## 5. Verification needed

Before/after comparison should measure:

- LCP;
- INP;
- CLS;
- initial JS bytes;
- first server response;
- image transfer size;
- ScrollTrigger/GSAP CPU time;
- WebGL initialization time.
