import type { Content } from "@/lib/content/schema";

// Written only from what the site already states. Founders: review the vision and purpose wording.
export const intro: Content["intro"] = {
  label: "What is SYS-Arena?",
  title: "Where *technology meets competitive gaming*",
  intro:
    "SYS-Arena is a gaming and technology organisation from Odisha. We run esports tournaments, daily online games, hackathons, tech fests, workshops and talks, and give students one place to play, build and learn.",
  points: [
    {
      icon: "sparkles",
      title: "Who we are",
      text: "A team of developers, creators and anchors, started in 2026. The people who plan an event also build its website, film it and host it on stage.",
    },
    {
      icon: "eye",
      title: "Our vision",
      text: "To build Odisha's home for student gaming and technology, where a tournament, a hackathon and a workshop all live in the same arena.",
    },
    {
      icon: "target",
      title: "Our purpose",
      text: "To bring together students who love gaming, technology, innovation and creativity, and give them well-run events to compete, create and grow.",
    },
    {
      icon: "trophy",
      title: "What we offer",
      text: "Esports tournaments, daily COD, BGMI, Free Fire and Valorant matches, hackathons, tech fests, workshops, seminars and webinars, online and on-ground.",
    },
    {
      icon: "users",
      title: "Community and collaboration",
      text: "Meet other players and builders, form squads and teams, share ideas, pick up new skills and take part in whatever excites you.",
    },
  ],
  cta: { label: "See upcoming events", href: "https://event.sys-arena.co.in" },
};
