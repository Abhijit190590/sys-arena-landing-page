import { describe, expect, it } from "vitest";
import { eventCategoryHref } from "@/lib/event-category-link";

describe("eventCategoryHref", () => {
  it.each([
    ["Esports tournaments", "https://event.sys-arena.co.in/esports"],
    ["Daily online games", "https://event.sys-arena.co.in/esports"],
    ["Hackathons", "https://event.sys-arena.co.in/events"],
    ["Workshops", "https://event.sys-arena.co.in/events"],
    ["Planning & decoration", "https://event.sys-arena.co.in/community"],
  ])("routes %s to its event-site destination", (title, expected) => {
    expect(eventCategoryHref(title)).toBe(expected);
  });

  it("uses a configured category destination when present", () => {
    expect(eventCategoryHref("Workshops", "https://events.example.org/workshops"))
      .toBe("https://events.example.org/workshops");
  });
});
