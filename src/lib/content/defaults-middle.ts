import type { Content } from "@/lib/content/schema";

const EVENTS_URL = "https://event.sys-arena.co.in";

export const events: Content["events"] = {
  label: "Upcoming events",
  title: "Find your next *match*",
  intro: "Pick an event, build your team and register on our event site.",
  empty: "No open events right now. Daily games for tomorrow are posted by 10:30 PM on the event site.",
  stepsTitle: "Every event lives on our *event site*",
  stepsIntro: "Browse what's coming up, build your team and register at event.sys-arena.co.in.",
  stepsPrimary: { label: "See upcoming events", href: EVENTS_URL },
  stepsSecondary: { label: "My registrations", href: `${EVENTS_URL}/me/registrations` },
  steps: [
    { title: "Pick an event", text: "Esports tournaments, tech workshops and talks, online and on-ground." },
    { title: "Build your team", text: "Play solo or bring your squad." },
    { title: "Register and compete", text: "Sign up in seconds and track your registrations in one place." },
  ],
};

export const games: Content["games"] = {
  label: "Games we run",
  title: "Every evening, *6 PM to 10 PM IST*",
  intro: "Solo or with your squad. Tomorrow's matches are posted by 10:30 PM.",
  items: [
    { name: "COD", full: "Call of Duty: Mobile", badge: "Daily", accent: "violet" },
    { name: "BGMI", full: "Battlegrounds Mobile India", badge: "Daily", accent: "cyan" },
    { name: "Free Fire", full: "Free Fire", badge: "Daily", accent: "fuchsia" },
    { name: "Valorant", full: "Valorant", badge: "Daily", accent: "indigo" },
  ],
};

export const why: Content["why"] = {
  label: "Why SYS-Arena",
  title: "One team for the *whole arena*",
  intro: "We're developers, creators and anchors, so the people who plan your event are the same people who build, film and host it.",
  items: [
    { title: "End to end", text: "Planning, decoration, hosting and live coverage, handled by one team." },
    { title: "Tech-first", text: "Our own event site handles listings, teams and registration, so signing up takes seconds." },
    { title: "Online and on-ground", text: "From daily online matches to full campus fests, at whatever scale you need." },
    { title: "Rooted in Odisha", text: "A local team that knows the colleges, players and communities here." },
  ],
};

export const partners: Content["partners"] = {
  label: "For colleges and brands",
  title: "Host a fest or *sponsor a tournament*",
  offers: [
    {
      icon: "graduation-cap",
      title: "For colleges",
      points: [
        "Host your annual tech fest with us",
        "Run a hackathon or esports tournament on campus",
        "Organise workshops, seminars and webinars for students",
        "Stage, decoration, anchors and live coverage sorted",
      ],
    },
    {
      icon: "megaphone",
      title: "For brands",
      points: [
        "Sponsor a tournament and reach young players",
        "Partner on a college fest or hackathon",
        "Get photos, reels and social content from the event",
      ],
    },
  ],
  cta: { label: "Get in touch", href: "#contact" },
};
