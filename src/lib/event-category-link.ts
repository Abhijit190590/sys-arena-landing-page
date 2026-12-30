import { EVENTS_SITE_URL } from "@/lib/events-url";

const CATEGORY_PATHS: Record<string, string> = {
  "esports tournaments": "/esports",
  "esports & daily games": "/esports",
  "online gaming": "/esports",
  "daily online games": "/esports",
  "hackathons & tech fests": "/events",
  "events & hackathons": "/events",
  "technology fests": "/events",
  "college tech fests": "/events",
  "learning & knowledge": "/events",
  workshops: "/events",
  "workshops & seminars": "/events",
  seminars: "/events",
  webinars: "/events",
  "seminars & webinars": "/events",
  "online & on-ground": "/events",
  "event management": "/community",
  "planning & decoration": "/community",
  "live coverage & hosting": "/community",
};

export function eventCategoryHref(title: string, href = ""): string {
  if (href.trim()) return href;
  const path = CATEGORY_PATHS[title.trim().toLowerCase()] ?? "/events";
  return `${EVENTS_SITE_URL}${path}`;
}
