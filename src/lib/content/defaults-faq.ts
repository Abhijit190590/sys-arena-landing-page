import type { Content } from "@/lib/content/schema";

// Answers only use facts the site already states. No fees, membership rules or numbers are made up:
// where a rule depends on the event, the answer points to the event page.
export const faq: Content["faq"] = {
  label: "FAQ",
  title: "Questions, *answered*",
  intro: "New to SYS-Arena? Start here. Still unsure? Call or WhatsApp us.",
  items: [
    {
      question: "What is SYS-Arena?",
      answer:
        "SYS-Arena is a gaming and technology organisation from Odisha. We run esports tournaments, daily online games, hackathons, tech fests, workshops, seminars and webinars, and we also build websites, apps and content.",
    },
    {
      question: "Why should I join SYS-Arena?",
      answer:
        "You get well-run events in one place: compete in tournaments, play daily matches, build at hackathons and learn at workshops and talks, alongside other students who share your interests.",
    },
    {
      question: "Who can become a member of SYS-Arena?",
      answer:
        "Our events are open to everyone. You don't need a separate membership to take part: register for any event on our event site.",
    },
    {
      question: "What activities and events does SYS-Arena organise?",
      answer:
        "Esports tournaments, daily COD, BGMI, Free Fire and Valorant matches from 6 PM to 10 PM IST, hackathons, college tech fests, workshops, seminars and webinars, online and on-ground.",
    },
    {
      question: "What are the different pillars or domains of SYS-Arena?",
      answer:
        "Three teams run everything: developers build the event site, websites and apps; creators shoot, edit and post photos, videos and reels; anchors host the stage, the stream and the voice-overs.",
    },
    {
      question: "How can I participate in hackathons and esports tournaments?",
      answer:
        "Open the event on event.sys-arena.co.in, play solo or build your team, and register. You can track every registration under My registrations.",
    },
    {
      question: "Do I need prior experience or technical skills to join?",
      answer:
        "Most events welcome beginners, from daily matches to webinars. Each event page lists its own rules and requirements, so check it before you register.",
    },
    {
      question: "How can I become part of the SYS-Arena team?",
      answer:
        "Tell us what you'd like to do, whether that's development, content, design or hosting, using the contact form below, or call or WhatsApp us.",
    },
    {
      question: "Where can I find updates about upcoming events?",
      answer:
        "Upcoming events are listed on this page and on event.sys-arena.co.in. Daily games for the next day are posted by 10:30 PM.",
    },
  ],
};
