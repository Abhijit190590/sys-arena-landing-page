import { Fragment, type ReactNode } from "react";
import { About } from "@/components/landing/about";
import { BackToTop } from "@/components/landing/back-to-top";
import { SpotlightTracker } from "@/components/landing/spotlight-tracker";
import { Contact } from "@/components/landing/contact";
import { CtaBand } from "@/components/landing/cta-band";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { Intro } from "@/components/landing/intro";
import { Games } from "@/components/landing/games";
import { Hero } from "@/components/landing/hero";
import { Marquee } from "@/components/landing/marquee";
import { Navbar } from "@/components/landing/navbar";
import { Offers } from "@/components/landing/offers";
import { SmokeCursor } from "@/components/landing/smoke-cursor";
import { ScrollUrlSync } from "@/components/landing/scroll-url-sync";
import { Partners } from "@/components/landing/partners";
import { Services } from "@/components/landing/services";
import { Team } from "@/components/landing/team";
import { WhyUs } from "@/components/landing/why-us";
import { getContent } from "@/lib/content/load";
import { orderSectionsCanonically, sectionIsVisible } from "@/lib/content/merge";
import type { Content } from "@/lib/content/schema";
import { organizationJsonLd } from "@/lib/json-ld";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";

// Rebuild at most every 5 minutes so content edits stay fresh without a database hit per visit.
export const revalidate = 300;

const SECTIONS: Record<Content["layout"]["sections"][number]["id"], (c: Content) => ReactNode> = {
  hero: (c) => <Hero hero={c.hero} />,
  marquee: (c) => <Marquee marquee={c.marquee} />,
  intro: (c) => <Intro intro={c.intro} />,
  games: (c) => <Games games={c.games} />,
  offers: (c) => <Offers intro={c.intro} />,
  services: (c) => <Services services={c.services} />,
  // The events layout slot remains available to CMS, while the marquee now has its own anchor.
  events: () => null,
  why: (c) => <WhyUs why={c.why} />,
  partners: (c) => <Partners partners={c.partners} />,
  about: (c) => <About about={c.about} intro={c.intro} />,
  team: (c) => <Team team={c.team} />,
  faq: (c) => <Faq faq={c.faq} site={c.site} />,
  cta: (c) => <CtaBand cta={c.cta} />,
  contact: (c) => <Contact contact={c.contact} site={c.site} />,
};

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  const shared = { title: site.seoTitle, description: site.description };
  return {
    ...shared,
    openGraph: {
      ...shared,
      type: "website",
      url: SITE.url,
      siteName: SITE.name,
      locale: "en_IN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "SYS-Arena: where technology meets competitive gaming" }],
    },
    twitter: { ...shared, card: "summary_large_image", images: ["/og.png"] },
  };
}

export default async function HomePage() {
  const content = await getContent();
  // Sections in canonical order (hero → about → services → events → …),
  // each at most once, navbar-mapped sections always visible regardless of database state.
  const seen = new Set<string>();
  const sections = orderSectionsCanonically(content.layout.sections).filter(
    (s) => sectionIsVisible(s) && !seen.has(s.id) && seen.add(s.id),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(content.site)).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-surface px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <Navbar nav={content.nav} />
      <main id="main" tabIndex={-1} className="outline-none">
        <ScrollUrlSync />
        {sections.map((s) => (
          <Fragment key={s.id}>{SECTIONS[s.id](content)}</Fragment>
        ))}
      </main>
      <Footer footer={content.footer} site={content.site} />
      <BackToTop />
      <SpotlightTracker />
      <SmokeCursor />
    </>
  );
}
