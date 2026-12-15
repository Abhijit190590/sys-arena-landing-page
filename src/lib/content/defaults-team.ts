import type { Content } from "@/lib/content/schema";

// From "SYS-Arena_Team_Plan.xlsx". Spellings confirmed: "Sahoo" and "Kshitiz Kumar".
const m = (name: string, role: string, group: string) => ({ name, role, group, photo: "", link: "", visible: true });

export const team: Content["team"] = {
  label: "Our Team",
  title: "The people behind *the arena*",
  intro: "{count} developers, creators, editors and anchors who plan, build, film and host every SYS-Arena event.",
  groups: [
    { name: "Founders", blurb: "Build the platform and lead the organisation", featured: true },
    { name: "Tech", blurb: "Test, fix and build new features", featured: false },
    { name: "Media", blurb: "Photos, videos, reels and promotion", featured: false },
    { name: "Editor", blurb: "Logos, posters and video edits", featured: false },
    { name: "Anchors", blurb: "On stage, on stream and on voice-over", featured: false },
  ],
  members: [
    m("Abhijit Dehury", "Co-founder & CEO", "Founders"),
    m("Abhijit Sahoo", "Co-founder & COO", "Founders"),
    m("Abhishek Das", "Co-founder & CFO", "Founders"),
    m("Shreya Samanta", "Developer", "Tech"),
    m("Shubham Choudhury", "Developer", "Tech"),
    m("Divyakant Pradhan", "QA Tester", "Tech"),
    m("Nikita Maharana", "QA Tester", "Tech"),
    m("Pratiksha Sahoo", "QA Tester", "Tech"),
    m("Shreya Prakash", "Content Creator & Social Media", "Media"),
    m("Subha Prakash", "Content Creator", "Media"),
    m("Shantanu Das", "Content Creator", "Media"),
    m("P. Sonali Patra", "Photographer", "Media"),
    m("Priyanshu Rath", "Designer & Video Editor", "Editor"),
    m("Kshitiz Kumar", "Anchor & Voice Artist", "Anchors"),
    m("Priya Mohapatra", "Anchor & Voice Artist", "Anchors"),
    m("Jayashree Manna", "Anchor & Voice Artist", "Anchors"),
  ],
};
