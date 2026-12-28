import type { Content } from "@/lib/content/schema";

const EVENTS_URL = "https://event.sys-arena.co.in";

export const about: Content["about"] = {
  label: "ABOUT SYS-ARENA",
  title: "Where *Technology Meets Competitive Gaming*",
  // Single source for the Who We Are copy; rendered once in the About section.
  body: "SYS-Arena is a gaming and technology organisation from Odisha, bringing together developers, creators, anchors, students and gamers. We organise esports tournaments, daily online games, hackathons, tech fests, workshops, seminars and webinars, giving students one place to play, build and learn.",
  pillars: [
    {
      icon: "code",
      title: "Developers",
      text: "Build the event site, websites and apps.",
    },
    {
      icon: "clapperboard",
      title: "Creators",
      text: "Shoot, edit and post photos, videos and reels.",
    },
    {
      icon: "mic",
      title: "Anchors",
      text: "Host the stage, the stream and the voice-overs.",
    },
  ],
  imageAlt:
    "SYS-Arena logo: where technology meets competitive gaming, since 2026",
  founded: "2026",
  statMembers: 16,
  statTeams: 5,
};

export const cta: Content["cta"] = {
  title: "Ready to *enter the arena?*",
  intro: "See what's on this week and register your squad in minutes.",
  primary: { label: "Explore events", href: EVENTS_URL },
  secondary: { label: "Talk to us", href: "#contact" },
};

export const contact: Content["contact"] = {
  label: "Contact",
  title: "Let's *build something amazing.*",
  intro:
    "Students, gamers, developers, organizers and potential collaborators—tell us what you have in mind and let's make it happen.",
  note: "Based in Odisha · Events across the state and online",
};

export const footer: Content["footer"] = {
  blurb:
    "Where technology meets competitive gaming. Tech fests, esports, hackathons, workshops and webinars from Odisha.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Event site", href: EVENTS_URL },
        { label: "My registrations", href: `${EVENTS_URL}/me/registrations` },
        { label: "What we do", href: "#freelance" },
        { label: "Upcoming events", href: "/events" },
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
