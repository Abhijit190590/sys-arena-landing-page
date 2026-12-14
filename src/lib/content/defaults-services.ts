import type { Content } from "@/lib/content/schema";

export const services: Content["services"] = {
  label: "What we do",
  title: "Events on the ground, *work online*",
  intro: "From the first planning call to the last live post, one team handles it.",
  groups: [
    {
      name: "Events",
      items: [
        { icon: "trophy", title: "Esports tournaments", text: "Brackets, rules, rooms and results for competitive gaming, online or on-ground.", tag: "Open to everyone" },
        { icon: "clock", title: "Daily online games", text: "COD, BGMI, Free Fire and Valorant matches every day from 6 PM to 10 PM IST.", tag: "" },
        { icon: "graduation-cap", title: "College tech fests", text: "Planning, stage and decoration, anchors and live coverage, handled end to end.", tag: "" },
        { icon: "code", title: "Hackathons", text: "Problem statements, judging and on-the-day coordination so teams can build something real.", tag: "" },
        { icon: "wrench", title: "Workshops", text: "Hands-on sessions where students learn by building, on campus or online.", tag: "" },
        { icon: "presentation", title: "Seminars", text: "Talks and panels on tech, careers and gaming, organised for colleges and communities.", tag: "" },
        { icon: "monitor-play", title: "Webinars", text: "Live online sessions anyone can join from anywhere, with Q&A at the end.", tag: "" },
        { icon: "party-popper", title: "Planning & decoration", text: "Themes, stage design and on-the-day coordination that make an event feel like an arena.", tag: "" },
        { icon: "radio", title: "Live coverage & hosting", text: "Anchors on stage and creators behind the camera, covering every moment as it happens.", tag: "" },
      ],
    },
    {
      name: "Digital work",
      items: [
        { icon: "laptop", title: "Websites", text: "Fast, modern sites for colleges, events and businesses, designed and built by our developers.", tag: "" },
        { icon: "smartphone", title: "Apps", text: "Web and mobile apps, from registration portals to custom tools for your team.", tag: "" },
        { icon: "camera", title: "Photo, video & social content", text: "Shoots, edits, reels and social media content that get your brand or event noticed.", tag: "" },
      ],
    },
  ],
};
