import { SECTION_IDS, type Content } from "@/lib/content/schema";
import { EVENTS_SITE_URL } from "@/lib/events-url";
import { OFFICIAL_INSTAGRAM_URL } from "@/lib/social";

// Built-in content: what the page shows if the database can't be reached,
// and what the one-time import copied into the database.

const EVENTS_URL = EVENTS_SITE_URL;

export const site: Content["site"] = {
  tagline: "Where technology meets competitive gaming",
  description:
    "Tech and gaming events from Odisha: college tech fests, esports tournaments, hackathons, workshops, seminars, webinars and daily online games, plus websites, apps and content.",
  seoTitle: "SYS-Arena | Tech, Gaming & Events in Odisha",
  phoneDisplay: "077510 61743",
  phoneHref: "tel:+917751061743",
  whatsappHref: "https://wa.me/917751061743",
  email: "",
  instagramUrl: OFFICIAL_INSTAGRAM_URL,
  facebookUrl: "",
  xUrl: "",
  youtubeUrl: "",
  linkedinUrl: "",
  eventsUrl: EVENTS_URL,
  myRegistrationsUrl: `${EVENTS_URL}/me/registrations`,
  reviewUrl: "",
};

export const layout: Content["layout"] = {
  // Canonical order enforced by SECTION_IDS: hero → marquee → about → offers →
  // services → games → events → why → partners → team → faq → cta → contact.
  // intro block stays hidden; its copy feeds the About Us section cards.
  sections: SECTION_IDS.map((id) => ({
    id,
    visible: id !== "intro",
  })),
};

export const nav: Content["nav"] = {
  links: [
    { href: "/#home", label: "Home" },
    { href: "/#about", label: "About Us" },
    { href: "/#freelance", label: "Freelance" },
    { href: "/#games", label: "Games" },
    { href: "/#team", label: "Our Team" },
    { href: "/#contact", label: "Contact Us" },
  ],
  cta: { label: "Events", href: "https://event.sys-arena.co.in/events" },
};

export const hero: Content["hero"] = {
  badge: "Live · Registrations open",
  title: "*SYS-ARENA*",
  intro:
    "Where Technology Meets Competitive Gaming. Tech fests, esports, hackathons, workshops, seminars, webinars and daily online games from Odisha, open to everyone.",
  primary: {
    label: "Discover Events",
    href: "https://event.sys-arena.co.in",
  },
  secondary: {
    label: "Explore Esports",
    href: "https://event.sys-arena.co.in/esports",
  },
  facts: [
    { icon: "gamepad", text: "Daily Games: 6–10 PM IST" },
    { icon: "wifi", text: "Online & On-Ground" },
  ],
  chips: [
    "Tech fests",
    "Esports",
    "Hackathons",
    "Workshops",
    "Seminars",
    "Webinars",
    "Daily game events",
    "Web & apps",
    "Content",
  ],
};

export const marquee: Content["marquee"] = {
  items: [
    "Esports tournaments",
    "COD",
    "BGMI",
    "Free Fire",
    "Valorant",
    "College tech fests",
    "Hackathons",
    "Workshops",
    "Seminars",
    "Webinars",
    "Online games",
    "Websites & apps",
    "Photo, video & reels",
  ],
};
