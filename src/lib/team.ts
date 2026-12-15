import type { Content } from "@/lib/content/schema";
import { TEAM_PHOTOS } from "@/lib/team-photos.generated";

// The team list itself now lives in the content (src/lib/content/defaults-team.ts and the database).
// Photos: save a file named after the member in public/profile-picture (see its README.txt).
// A photo set on the member itself wins; members with neither show initials.

export type Member = Content["team"]["members"][number];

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
  return member.photo || photos[photoSlug(member.name)] || "";
}
