import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { initials, visibleMembers } from "@/lib/team";

const team = DEFAULT_CONTENT.team;

describe("team", () => {
  it("makes initials from first and last name", () => {
    expect(initials("Abhijit Dehury")).toBe("AD");
    expect(initials("Priyanshu")).toBe("P");
    expect(initials("  shreya  prakash ")).toBe("SP");
  });

  it("lists every member once", () => {
    const names = team.members.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("shows all 16 built-in members", () => {
    expect(visibleMembers(team)).toHaveLength(16);
  });

  it("hides members who are switched off or whose group was removed", () => {
    const edited = {
      ...team,
      groups: team.groups.filter((g) => g.name !== "Anchors"),
      members: team.members.map((m, i) => (i === 0 ? { ...m, visible: false } : m)),
    };
    // 16 minus 1 hidden founder minus 3 anchors.
    expect(visibleMembers(edited)).toHaveLength(12);
  });
});
