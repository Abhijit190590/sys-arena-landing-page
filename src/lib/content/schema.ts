import { z } from "zod";
import { href, icon, link, optionalHref, text } from "@/lib/content/primitives";

const heading = { label: text(60), title: text(120), intro: text(400) };
const card = z.object({ title: text(80), text: text(300) });

export const SECTION_IDS = [
  "hero", "marquee", "about", "intro", "offers", "services", "games", "events", "why", "partners", "team", "faq", "cta", "contact",
] as const;

// Social profiles: empty hides the icon. Defaults keep older saved rows (without these fields) valid.
const social = optionalHref.default("");

export const schemas = {
  site: z.object({
    tagline: text(120),
    description: text(300),
    seoTitle: text(70),
    phoneDisplay: text(30),
    phoneHref: href,
    whatsappHref: href,
    email: z.union([z.literal(""), z.email()]),
    instagramUrl: optionalHref,
    facebookUrl: social,
    xUrl: social,
    youtubeUrl: social,
    linkedinUrl: social,
    eventsUrl: href,
    myRegistrationsUrl: href,
    reviewUrl: optionalHref.default(""),
  }),
  layout: z.object({
    sections: z.array(z.object({ id: z.enum(SECTION_IDS), visible: z.boolean() })).max(20),
  }),
  nav: z.object({ links: z.array(link).max(8), cta: link }),
  hero: z.object({
    badge: text(60),
    title: text(120),
    intro: text(400),
    primary: link,
    secondary: link,
    facts: z.array(z.object({ icon, text: text(60) })).max(6),
    chips: z.array(text(40)).max(16),
  }),
  intro: z.object({
    ...heading,
    points: z.array(z.object({ icon, title: text(60), text: text(400) })).max(12),
    cta: link,
  }),
  marquee: z.object({ items: z.array(text(40)).max(24) }),
  services: z.object({
    ...heading,
    groups: z.array(z.object({
      name: text(40),
      items: z.array(z.object({
        icon,
        title: text(60),
        text: text(300),
        tag: text(40),
        href: optionalHref.default(""),
      })).max(16),
    })).max(4),
  }),
  events: z.object({
    ...heading,
    empty: text(300),
    stepsTitle: text(120),
    stepsIntro: text(300),
    stepsPrimary: link,
    stepsSecondary: link,
    steps: z.array(card).max(6),
  }),
  games: z.object({
    ...heading,
    items: z.array(z.object({
      name: text(20),
      full: text(60),
      badge: text(20),
      accent: z.enum(["violet", "cyan", "fuchsia", "indigo"]),
    })).max(8),
  }),
  why: z.object({ ...heading, items: z.array(card).max(8) }),
  partners: z.object({
    label: text(60),
    title: text(120),
    offers: z.array(z.object({ icon, title: text(60), points: z.array(text(160)).max(8) })).max(4),
    cta: link,
  }),
  about: z.object({
    label: text(60),
    title: text(120),
    body: text(1200),
    pillars: z.array(z.object({ icon, title: text(40), text: text(160) })).max(6),
    imageAlt: text(200),
    founded: text(10),
    // Published statistics. Defaults keep rows saved before these fields existed valid.
    statMembers: z.number().int().min(0).max(999).default(16),
    statTeams: z.number().int().min(0).max(99).default(5),
  }),
  team: z.object({
    ...heading,
    groups: z.array(z.object({
      name: text(40),
      blurb: text(120),
      featured: z.boolean(),
      // Placeholders to render while a group's profiles are still pending.
      pendingSlots: z.number().int().min(0).max(6).default(0),
    })).max(12),
    members: z.array(z.object({
      name: text(80),
      role: text(80),
      group: text(40),
      photo: z.string().max(300),
      link: optionalHref,
      bio: z.string().trim().max(1200).optional(),
      visible: z.boolean(),
    })).max(100),
  }),
  faq: z.object({
    ...heading,
    items: z.array(z.object({ question: text(160), answer: text(800) })).max(20),
  }),
  cta: z.object({ title: text(120), intro: text(300), primary: link, secondary: link }),
  contact: z.object({ ...heading, note: text(200) }),
  footer: z.object({
    blurb: text(300),
    columns: z.array(z.object({ title: text(40), links: z.array(link).max(10) })).max(4),
    copyright: text(80),
    location: text(80),
  }),
} as const;

export type BlockKey = keyof typeof schemas;
export type Content = { [K in BlockKey]: z.infer<(typeof schemas)[K]> };
export const BLOCK_KEYS = Object.keys(schemas) as BlockKey[];
