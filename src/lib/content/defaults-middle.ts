import type { Content } from "@/lib/content/schema";

const EVENTS_URL = "https://event.sys-arena.co.in/events";

export const events: Content["events"] = {
  label: "Events",
  title: "Explore Our *Events*",
  intro: "Explore competitions, campus events and learning opportunities.",
  empty:
    "No events are open for registration right now. Visit the event site for updates.",
  stepsTitle: "Every event lives on our *event site*",
  stepsIntro:
    "Browse what's coming up, build your team and register at event.sys-arena.co.in.",
  stepsPrimary: { label: "See upcoming events", href: EVENTS_URL },
  stepsSecondary: {
    label: "My registrations",
    href: `${EVENTS_URL}/me/registrations`,
  },
  steps: [
    {
      title: "Pick an event",
      text: "Esports tournaments, tech workshops and talks, online and on-ground.",
    },
    { title: "Build your team", text: "Play solo or bring your squad." },
    {
      title: "Register and compete",
      text: "Sign up in seconds and track your registrations in one place.",
    },
  ],
};

export const games: Content["games"] = {
  label: "Games we run",
  title: "Games We *Run*",
  intro: "Explore the games our community plays.",
  items: [
    {
      name: "COD Mobile",
      full: "Call of Duty: Mobile",
      badge: "",
      accent: "violet",
    },
    {
      name: "BGMI",
      full: "Battlegrounds Mobile India",
      badge: "",
      accent: "cyan",
    },
    { name: "Free Fire", full: "Free Fire", badge: "", accent: "fuchsia" },
    { name: "Valorant", full: "Valorant", badge: "", accent: "indigo" },
  ],
};

export const why: Content["why"] = {
  label: "Why SYS-Arena",
  title: "One team for the *whole arena*",
  intro:
    "We're developers, creators and anchors, so the people who plan your event are the same people who build, film and host it.",
  items: [
    {
      title: "End to end",
      text: "Planning, decoration, hosting and live coverage, handled by one team.",
    },
    {
      title: "Tech-first",
      text: "Our own event site handles listings, teams and registration, so signing up takes seconds.",
    },
    {
      title: "Online and on-ground",
      text: "From online matches to full campus fests, at whatever scale you need.",
    },
    {
      title: "Rooted in Odisha",
      text: "A local team that knows the colleges, players and communities here.",
    },
  ],
};

export const partners: Content["partners"] = {
  label: "For colleges and brands",
  title: "Host a Fest. Power a Tournament. Partner with SYS-Arena.",
  offers: [
    {
      icon: "graduation-cap",
      title: "For Colleges",
      points: ["Tech fests, hackathons and campus esports tournaments."],
    },
    {
      icon: "megaphone",
      title: "For Brands",
      points: ["Tournament sponsorships and event partnerships."],
    },
  ],
  cta: { label: "Get in Touch", href: "#contact" },
};
