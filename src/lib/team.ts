import type { Content } from "@/lib/content/schema";

// The team list itself now lives in the content (src/lib/content/defaults-team.ts and the database).
// TODO(team-photos): photos are set per member in the manager (Phase 3). Members without one show initials.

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
