import { about, contact, cta, footer } from "@/lib/content/defaults-bottom";
import { faq } from "@/lib/content/defaults-faq";
import { intro } from "@/lib/content/defaults-intro";
import { events, games, partners, why } from "@/lib/content/defaults-middle";
import { services } from "@/lib/content/defaults-services";
import { team } from "@/lib/content/defaults-team";
import { hero, layout, marquee, nav, site } from "@/lib/content/defaults-top";
import type { Content } from "@/lib/content/schema";

export const DEFAULT_CONTENT: Content = {
  site, layout, nav, hero, intro, marquee, services, events, games, why, partners, about, team, faq, cta, contact,
  footer,
};
