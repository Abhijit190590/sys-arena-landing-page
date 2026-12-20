import type { Content } from "@/lib/content/schema";
import { SITE } from "@/lib/site";
import { socialLinks } from "@/lib/social";

/** FAQPage data, so search engines can show the questions and answers. */
export function faqJsonLd(items: Content["faq"]["items"]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function organizationJsonLd(site: Content["site"]) {
  const telephone = site.phoneHref.startsWith("tel:") ? site.phoneHref.slice(4) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo-mark.png`,
    description: site.description,
    ...(telephone ? { telephone } : {}),
    areaServed: { "@type": "State", name: "Odisha" },
    address: { "@type": "PostalAddress", addressRegion: "Odisha", addressCountry: "IN" },
    sameAs: [site.eventsUrl, ...socialLinks(site).map((s) => s.href)],
    ...(telephone
      ? { contactPoint: { "@type": "ContactPoint", telephone, contactType: "customer support", areaServed: "IN" } }
      : {}),
  };
}
