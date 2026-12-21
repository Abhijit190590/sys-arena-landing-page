import { SECTION_IDS, type Content } from "@/lib/content/schema";

// Built-in content: what the page shows if the database can't be reached,
// and what the one-time import copied into the database.

const EVENTS_URL = "https://event.sys-arena.co.in";

export const site: Content["site"] = {
  tagline: "Where technology meets competitive gaming",
  description:
    "Tech and gaming events from Odisha: college tech fests, esports tournaments, hackathons, workshops, seminars, webinars and daily online games, plus websites, apps and content.",
  seoTitle: "SYS-Arena | Tech, Gaming & Events in Odisha",
  phoneDisplay: "077510 61743",
  phoneHref: "tel:+917751061743",
  whatsappHref: "https://wa.me/917751061743",
  email: "",
  // Each icon shows once its official link is set. Instagram is the profile linked from event.sys-arena.co.in.
  instagramUrl: "https://www.instagram.com/sys_arena_pvt_ltd/",
  facebookUrl: "",
  xUrl: "",
  youtubeUrl: "",
  linkedinUrl: "",
  eventsUrl: EVENTS_URL,
  myRegistrationsUrl: `${EVENTS_URL}/me/registrations`,
};

export const layout: Content["layout"] = {
  // Canonical order enforced by SECTION_IDS: hero → about → services → events → games →
  // marquee → why → partners → team → faq → cta → contact.
  // Marquee sits after Games so About Us is immediately below the hero.
  // intro block stays hidden; its copy feeds the About Us section cards.
  sections: SECTION_IDS.map((id) => ({
    id,
    visible: id !== "intro",
  })),
};

export const nav: Content["nav"] = {
  links: [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#events", label: "Events" },
    { href: "#team", label: "Our Team" },
    { href: "#contact", label: "Contact Us" },
  ],
  cta: { label: "Explore Events", href: EVENTS_URL },
};

export const hero: Content["hero"] = {
  badge: "Live · Registrations open",
  title: "*SYS-ARENA*",
  intro: "Where Technology Meets Competitive Gaming. Tech fests, esports, hackathons, workshops, seminars, webinars and daily online games from Odisha, open to everyone.",
  primary: { label: "Explore Events", href: "#events" },
  secondary: { label: "Explore Esports", href: "#games" },
  facts: [
    { icon: "gamepad", text: "Online gaming" },
    { icon: "wifi", text: "Online & on-ground" },
    { icon: "map-pin", text: "Based in Odisha" },
  ],
  chips: ["Tech fests", "Esports", "Hackathons", "Workshops", "Seminars", "Webinars", "Daily game events", "Web & apps", "Content"],
};

export const marquee: Content["marquee"] = {
  items: [
    "Esports tournaments", "COD", "BGMI", "Free Fire", "Valorant", "College tech fests", "Hackathons",
    "Workshops", "Seminars", "Webinars", "Online games", "Websites & apps", "Photo, video & reels",
  ],
};
