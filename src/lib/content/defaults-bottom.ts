import type { Content } from "@/lib/content/schema";

const EVENTS_URL = "https://event.sys-arena.co.in";

export const about: Content["about"] = {
  label: "About",
  title: "Who *we are*",
  body: "SYS-Arena is a team of developers, creators and anchors based in Odisha. The people who plan your event are the same people who build its website, film it and host it on stage, so nothing gets lost between teams. We started in 2026 to give players and colleges in Odisha well-run tournaments, fests, hackathons, workshops, seminars and webinars.",
  pillars: [
    { icon: "code", title: "Developers", text: "Build the event site, websites and apps." },
    { icon: "clapperboard", title: "Creators", text: "Shoot, edit and post photos, videos and reels." },
    { icon: "mic", title: "Anchors", text: "Host the stage, the stream and the voice-overs." },
  ],
  imageAlt: "SYS-Arena logo: where technology meets competitive gaming, since 2026",
  founded: "2026",
};

export const cta: Content["cta"] = {
  title: "Ready to *enter the arena?*",
  intro: "See what's on this week and register your squad in minutes.",
  primary: { label: "Explore events", href: EVENTS_URL },
  secondary: { label: "Talk to us", href: "#contact" },
};

export const contact: Content["contact"] = {
  label: "Contact",
  title: "Talk to the *SYS-Arena* team",
  intro: "Planning a fest, a tournament or a project? Tell us about it and we'll get back to you.",
  note: "Based in Odisha · Events across the state and online",
};

export const footer: Content["footer"] = {
  blurb: "Where technology meets competitive gaming. Tech fests, esports, hackathons, workshops and webinars from Odisha.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Event site", href: EVENTS_URL },
        { label: "My registrations", href: `${EVENTS_URL}/me/registrations` },
        { label: "What we do", href: "#services" },
        { label: "Upcoming events", href: "#events" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Why us", href: "#why" },
        { label: "About", href: "#about" },
        { label: "Our team", href: "#team" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
  copyright: "© 2026 SYS-Arena",
  location: "Odisha, India",
};
