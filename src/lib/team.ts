import type { Content } from "@/lib/content/schema";
import { TEAM_PHOTOS } from "@/lib/team-photos.generated";

// The team list itself now lives in the content (src/lib/content/defaults-team.ts and the database).
// Photos: save a file named after the member in public/profile-picture (see its README.txt).
// A photo set on the member itself wins; members with neither show initials.

export const ABHIJIT_FOUNDER_NOTE = [
  "A vision built into reality.",
  "“I love building software and turning ideas into something people can actually use.",
  "SYS-ARENA began with a simple vision: creating a platform where gamers, tech enthusiasts and young students are taken seriously, valued fairly and given a genuine stage to showcase their potential.",
  "Today, as Founder & CEO, I continue to build that vision — often writing code late at night, because that's where I'm happiest.",
  "Everyone deserves a stage where they belong.”",
  "— Abhijit",
].join("\n\n");

export const ABHISHEK_CFO_NOTE = [
  "Hey, I'm Abhisek Das, CFO of SYS-Arena! 👋",
  "I handle the finance and development for our society, and I'm also the person who jumps in to fill any role the team needs — whether it's planning, tech, coordination, or last-minute problem-solving.",
  "My job is simple: make sure our ideas turn into real, well-organised events. From budgeting and sponsorships to building the systems behind the scenes, I make sure everything runs smooth, on time, and on budget.",
  "For me, SYS-Arena is not just about events — it's about giving our team a platform to learn, lead, and create something legendary together.",
].join("\n\n");

export const PRATIKHYA_BACKEND_BIO = [
  "Backend Developer",
  "Backend Development: Developed and maintained backend services and application functionality.",
  "API Development & Integration: Built and integrated APIs to enable seamless communication between application components.",
  "Database Management: Managed databases, data operations and information handling.",
  "Debugging & Maintenance: Identified and resolved backend issues to ensure reliable functionality.",
  "Performance Optimization: Improved backend efficiency, reliability and application performance.",
  "Building reliable systems behind every experience.",
  "— Pratikhya Sahoo",
].join("\n");

export type Member = Content["team"]["members"][number];

export type MemberProfile = {
  designation: string;
  description: string;
  instagram: string;
};

const memberProfiles: Record<string, MemberProfile> = {
  "P. Sonali Patra": {
    designation: "Photographer | Visual Storyteller",
    description: "Capturing moments that people can feel through every frame.",
    instagram: "phiotographor",
  },
  "Shantanu Das": {
    designation: "Visual Creator | Videographer & Photographer",
    description: "Capturing moments, emotions and stories through creative visuals.",
    instagram: "capturedbySantanu",
  },
  "Priyanshu Rath": {
    designation: "Photo Editor | Creative Visual Artist",
    description: "Turning raw moments into eye-catching visuals through creative photo and video editing.",
    instagram: "legend__2x_134",
  },
  "Kshitiz Kumar Chandel": {
    designation: "Anchor | Event Host",
    description: "Hosting events, engaging audiences and making every stage memorable.",
    instagram: "i.kshitiz__",
  },
  "Priya Mahapatra": {
    designation: "Professional Anchor | Public Speaker",
    description: "Creating memorable moments through event hosting and confident stage presentation.",
    instagram: "priya_mahapatra_18",
  },
};

const legacyPhotoSlugs: Record<string, string> = {
  "kshitiz-kumar-chandel": "kshitiz-kumar",
  "priya-mahapatra": "priya-mohapatra",
};

export function memberProfile(name: string): MemberProfile | undefined {
  return memberProfiles[name];
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/** Members to show, each in a group that exists. */
export function visibleMembers(team: Content["team"]): Member[] {
  const groups = new Set(team.groups.map((g) => g.name));
  return team.members.filter((m) => m.visible && groups.has(m.group));
}

/** "P. Sonali Patra" -> "p-sonali-patra", the file name (without extension) to save a photo under. */
export function photoSlug(name: string): string {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The member's own photo, else the file saved in public/profile-picture, else "". */
export function memberPhoto(member: Member, photos: Record<string, string> = TEAM_PHOTOS): string {
  const slug = photoSlug(member.name);
  return member.photo || photos[slug] || photos[legacyPhotoSlugs[slug] ?? ""] || "";
}
