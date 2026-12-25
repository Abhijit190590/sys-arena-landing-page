export const SECTION_IDS = [
  "hero", "marquee", "about", "intro", "offers", "services", "games", "events", "why", "partners", "team", "faq", "cta", "contact",
] as const;

export const BLOCK_KEYS = [
  "site", "layout", "nav", "hero", "intro", "marquee", "services", "events", "games", "why", "partners",
  "about", "team", "faq", "cta", "contact", "footer",
] as const;

export type BlockKey = (typeof BLOCK_KEYS)[number];
export type { Content } from "@/lib/content/schema.server";
