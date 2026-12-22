import { DEFAULT_CONTENT } from "@/lib/content/defaults";

// Fixed facts about the site. Everything editable (contact, links, text) lives in the content:
// src/lib/content/defaults*.ts and the cms_content table.
export const SITE = {
  name: "SYS-Arena",
  url: "https://sys-arena.co.in",
  /** Built-in values, for places that can't wait for the database (manifest, error messages). */
  description: DEFAULT_CONTENT.site.description,
  eventsUrl: DEFAULT_CONTENT.site.eventsUrl,
  reviewUrl: DEFAULT_CONTENT.site.reviewUrl,
  phoneDisplay: DEFAULT_CONTENT.site.phoneDisplay,
};
