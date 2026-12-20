import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { splitHighlights } from "@/lib/content/highlights";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { mergeContent, placeNewSections, sectionIsVisible } from "@/lib/content/merge";
import { href } from "@/lib/content/primitives";
import { BLOCK_KEYS, schemas, type BlockKey } from "@/lib/content/schema";
import { buildSeedSql } from "@/lib/content/seed-sql";
import { visibleMembers } from "@/lib/team";

const SEED_FILE = fileURLToPath(new URL("../supabase/migrations/20261217010100_cms_content_seed.sql", import.meta.url));

describe("built-in content", () => {
  it.each(BLOCK_KEYS)("block %s passes its schema", (key) => {
    expect(schemas[key].safeParse(DEFAULT_CONTENT[key]).success).toBe(true);
  });

  it("puts every team member in a known group", () => {
    const groups = new Set(DEFAULT_CONTENT.team.groups.map((g) => g.name));
    for (const m of DEFAULT_CONTENT.team.members) expect(groups.has(m.group)).toBe(true);
  });

  it("defines the specified navbar and hero action destinations", () => {
    expect(DEFAULT_CONTENT.nav.links.map((link) => link.label)).toEqual([
      "Home",
      "About Us",
      "Services",
      "Events",
      "Our Team",
      "Contact Us",
    ]);
    expect(DEFAULT_CONTENT.nav.links.map((link) => link.href)).toEqual([
      "#home",
      "#about",
      "#services",
      "#events",
      "#team",
      "#contact",
    ]);
    expect(DEFAULT_CONTENT.nav.cta.label).toBe("Explore Events");
    expect(DEFAULT_CONTENT.hero.primary.label).toBe("Explore Events");
    expect(DEFAULT_CONTENT.hero.secondary).toEqual({
      label: "Explore Esports",
      href: "#games",
    });
    expect(DEFAULT_CONTENT.hero.primary.href).toBe("#events");
  });

  it("places the marquee after games and keeps a single About section", () => {
    const sectionIds = DEFAULT_CONTENT.layout.sections.map((section) => section.id);
    expect(sectionIds.slice(0, 3)).toEqual(["hero", "about", "intro"]);
    expect(sectionIds.indexOf("marquee")).toBe(sectionIds.indexOf("games") + 1);
    expect(sectionIds.filter((id) => id === "about")).toHaveLength(1);
    expect(DEFAULT_CONTENT.layout.sections.find((section) => section.id === "intro")?.visible).toBe(false);
    expect(DEFAULT_CONTENT.layout.sections.find((section) => section.id === "why")?.visible).toBe(true);
  });

  it("scrolls Home → About Us → Services → Events → Why Choose Us → Team in order", () => {
    const sections = DEFAULT_CONTENT.layout.sections.filter((section) => section.visible);
    const ids = sections.map((section) => section.id);
    const at = (id: (typeof ids)[number]) => ids.indexOf(id);
    expect(at("about")).toBe(at("hero") + 1);
    expect(at("services")).toBe(at("about") + 1);
    expect(at("events")).toBe(at("services") + 1);
    expect(at("why")).toBeGreaterThan(at("events"));
    expect(at("team")).toBeGreaterThan(at("why"));
    expect(at("contact")).toBe(ids.length - 1);
    for (const id of ["hero", "about", "services", "events", "why", "team", "contact"]) {
      expect(sections.find((section) => section.id === id)?.visible).toBe(true);
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps Events to four combined cards and defines the freelance project hub", () => {
    const eventGroup = DEFAULT_CONTENT.services.groups.find((group) => group.name === "Events");
    const digitalGroup = DEFAULT_CONTENT.services.groups.find((group) => group.name === "Freelance & Digital Solutions");
    expect(eventGroup?.items.map(({ title }) => title)).toEqual([
      "Esports & Daily Games",
      "Events & Hackathons",
      "Workshops & Seminars",
      "Event Management",
    ]);
    expect(eventGroup?.items.map(({ href }) => href)).toEqual([
      "https://event.sys-arena.co.in/esports",
      "https://event.sys-arena.co.in/events",
      "https://event.sys-arena.co.in/events",
      "https://event.sys-arena.co.in/community",
    ]);
    expect(eventGroup?.items.map(({ text }) => text)).toEqual([
      "Competitive tournaments and daily online gaming.",
      "College tech fests, hackathons and student events.",
      "Hands-on learning sessions and technology talks.",
      "Planning, decoration, live coverage and hosting.",
    ]);
    expect(DEFAULT_CONTENT.services).toMatchObject({
      label: "FREELANCE PROJECT HUB",
      title: "Your Projects. Our People. Endless Possibilities.",
      intro: "Whether you need a digital solution or want to work on exciting projects, we're building a space that connects clients with creative developers.",
    });
    expect(digitalGroup?.items.map(({ title }) => title)).toEqual([
      "Final Year Projects",
      "Landing Pages",
      "Web Apps",
    ]);
    expect(digitalGroup?.items.map(({ href }) => href)).toEqual([
      "/freelance/final-year-projects",
      "/freelance/landing-pages",
      "/freelance/web-apps",
    ]);
    expect(digitalGroup?.items[2]?.tag).toBe("COMING SOON");
    expect(JSON.stringify(digitalGroup)).not.toMatch(/Photo, video|social content|UI\/UX & Website Redesign/i);
    expect(DEFAULT_CONTENT.games.items.map(({ name }) => name)).toEqual(["COD Mobile", "BGMI", "Free Fire", "Valorant"]);
    expect(DEFAULT_CONTENT.games.items.every(({ badge }) => badge === "")).toBe(true);
    expect(JSON.stringify(DEFAULT_CONTENT).toLowerCase()).not.toContain("10:30 pm");
  });

  it("preserves the published About statistics", () => {
    expect(visibleMembers(DEFAULT_CONTENT.team)).toHaveLength(18);
    expect(DEFAULT_CONTENT.team.members.some(({ name }) => name === "Jayashree Manna")).toBe(false);
    expect(new Set(visibleMembers(DEFAULT_CONTENT.team).map((member) => member.group)).size).toBe(6);
    expect(DEFAULT_CONTENT.about.founded).toBe("2026");
    expect(DEFAULT_CONTENT.about.statMembers).toBe(16);
    expect(DEFAULT_CONTENT.about.statTeams).toBe(5);
  });

  it("keeps the Who We Are copy and cards exact and unduplicated", () => {
    const paragraph =
      "SYS-Arena is a gaming and technology organisation from Odisha, bringing together developers, creators, anchors, students and gamers. We organise esports tournaments, daily online games, hackathons, tech fests, workshops, seminars and webinars, giving students one place to play, build and learn.";
    expect(DEFAULT_CONTENT.intro.intro).toBe(paragraph);
    expect(DEFAULT_CONTENT.about.body).toBe(paragraph);
    expect(DEFAULT_CONTENT.about.pillars).toEqual([
      { icon: "code", title: "Developers", text: "Build the event site, websites and apps." },
      { icon: "clapperboard", title: "Creators", text: "Shoot, edit and post photos, videos and reels." },
      { icon: "mic", title: "Anchors", text: "Host the stage, the stream and the voice-overs." },
    ]);
  });

  it("keeps Brand Ambassadors with real profiles and no pending slots", () => {
    const ambassadors = DEFAULT_CONTENT.team.groups.find((group) => group.name === "Brand Ambassadors");
    expect(ambassadors?.pendingSlots).toBe(0);
    const members = DEFAULT_CONTENT.team.members.filter((m) => m.group === "Brand Ambassadors");
    expect(members).toHaveLength(3);
    expect(members.map((m) => m.name)).toEqual(["Alisha Sahoo", "Disha Palai", "Sneha Pal"]);
  });

  // The import already ran on the live database, so it is never regenerated. What matters is that
  // every row it wrote still passes today's schema (new fields must have defaults).
  it("keeps every already-imported row valid", () => {
    const sql = readFileSync(SEED_FILE, "utf8");
    const rows = [...sql.matchAll(/\('(\w+)', \$cms\$([\s\S]*?)\$cms\$::jsonb\)/g)];
    expect(rows.length).toBeGreaterThan(10);
    for (const [, key, json] of rows) {
      const result = schemas[key as BlockKey].safeParse(JSON.parse(json!));
      expect(result.success, `${key}: ${result.error?.message}`).toBe(true);
    }
  });

  it("can still build an import for new projects", () => {
    expect(buildSeedSql(DEFAULT_CONTENT)).toContain("('faq', $cms$");
  });
});

describe("placeNewSections", () => {
  it("puts sections a saved layout doesn't know at their default place", () => {
    const saved = DEFAULT_CONTENT.layout.sections.filter((s) => s.id !== "intro" && s.id !== "faq");
    const ids = placeNewSections(saved).map((s) => s.id);
    expect(ids.slice(0, 4)).toEqual(["hero", "about", "intro", "services"]);
    expect(ids.indexOf("marquee")).toBe(ids.indexOf("games") + 1);
    expect(ids.indexOf("faq")).toBe(ids.indexOf("team") + 1);
  });

  it("keeps the owner's order and hidden sections", () => {
    const saved = [
      { id: "contact" as const, visible: true },
      { id: "hero" as const, visible: false },
    ];
    const out = placeNewSections(saved);
    expect(out[0]).toEqual({ id: "contact", visible: true });
    expect(out.find((s) => s.id === "hero")?.visible).toBe(false);
    expect(out.find((s) => s.id === "intro")).toEqual({ id: "intro", visible: false });
    expect(out).toHaveLength(DEFAULT_CONTENT.layout.sections.length);
  });
});

describe("mergeContent", () => {
  it("uses built-in content when the database is empty", () => {
    const { content, fallbacks } = mergeContent([]);
    expect(content).toEqual(DEFAULT_CONTENT);
    expect(fallbacks).toHaveLength(BLOCK_KEYS.length);
  });

  it("uses a valid database block", () => {
    const hero = { ...DEFAULT_CONTENT.hero, badge: "New badge" };
    const { content, fallbacks } = mergeContent([{ key: "hero", data: hero }]);
    expect(content.hero.badge).toBe("New badge");
    expect(fallbacks).not.toContain("hero");
  });

  it("adds Shreya's Founder card when a valid CMS team row is missing her", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.filter((member) => member.name !== "Shreya Samantha"),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);
    const shreya = content.team.members.filter((member) => member.name === "Shreya Samantha");

    expect(shreya).toHaveLength(1);
    expect(shreya[0]).toMatchObject({
      role: "HR (Human Resources)",
      group: "Founders",
      photo: "/profile-picture/shreya-samanta.jpeg",
      bio: "Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.",
      visible: true,
    });
    expect(content.team.members.filter((member) => member.name !== "Shreya Samantha")).toEqual(cmsTeam.members);
  });

  it("normalizes Shreya's CMS card to one visible Founder entry", () => {
    const defaultShreya = DEFAULT_CONTENT.team.members.find((member) => member.name === "Shreya Samantha");
    if (!defaultShreya) throw new Error("Default Shreya Founder profile is missing");
    const staleShreya = {
      ...defaultShreya,
      name: "Shreya Samanta",
      role: "HR",
      group: "Tech",
      bio: "",
      visible: false,
    };
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: [
        ...DEFAULT_CONTENT.team.members.filter((member) => member.name !== "Shreya Samantha"),
        staleShreya,
        { ...staleShreya, name: "Shreya Samantha" },
      ],
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);
    const shreya = content.team.members.filter((member) => member.name === "Shreya Samantha");

    expect(shreya).toHaveLength(1);
    expect(shreya[0]).toMatchObject({
      role: "HR (Human Resources)",
      group: "Founders",
      bio: defaultShreya.bio,
      visible: true,
    });
    expect(content.team.members.some((member) => member.name === "Shreya Samanta")).toBe(false);
  });

  it("normalizes legacy anchor names for the existing profile cards", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.map((member) => {
        if (member.name === "Kshitiz Kumar Chandel") return { ...member, name: "Kshitiz Kumar" };
        if (member.name === "Priya Mahapatra") return { ...member, name: "Priya Mohapatra" };
        return member;
      }),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);

    expect(content.team.members.filter((member) => member.name === "Kshitiz Kumar Chandel")).toHaveLength(1);
    expect(content.team.members.filter((member) => member.name === "Priya Mahapatra")).toHaveLength(1);
    expect(content.team.members.some((member) =>
      member.name === "Kshitiz Kumar" || member.name === "Priya Mohapatra",
    )).toBe(false);
  });

  it("uses the updated Tech profiles over stale valid CMS data", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.map((member) =>
        member.name === "Pratikhya Sahoo" ||
        member.name === "Subham Choudhury" ||
        member.name === "Nikita Maharana"
          ? { ...member, role: "Developer", bio: "Old CMS profile" }
          : member,
      ),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);
    const pratikhya = content.team.members.find((member) => member.name === "Pratikhya Sahoo");
    const subham = content.team.members.find((member) => member.name === "Subham Choudhury");
    const nikita = content.team.members.find((member) => member.name === "Nikita Maharana");

    expect(pratikhya?.role).toBe("Backend Developer");
    expect(pratikhya?.bio).toBe("Old CMS profile");
    expect(subham?.role).toBe("UI/UX Developer & Database Manager");
    expect(subham?.bio?.split("\n")).toHaveLength(7);
    expect(nikita?.role).toBe("Frontend & Backend Manager");
    expect(nikita?.bio?.split("\n")).toEqual([
      "Frontend & Backend Manager",
      "Frontend Development: Developed responsive, modern, and interactive user interfaces.",
      "UI/UX Implementation: Translated design concepts into functional and user-friendly web experiences.",
      "Backend Development: Worked on server-side functionality, API integration, and application logic.",
      "Database Management: Worked with database integration and data handling for application functionality.",
      "System Integration: Coordinated frontend and backend integration to ensure seamless application performance.",
      "Performance Optimization: Improved website responsiveness, functionality, and overall user experience.",
    ]);
  });

  it("normalizes Divyakant's legacy Tech profile and applies his current details", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.map((member) =>
        member.name === "Divyakant Pradhan"
          ? {
              ...member,
              name: "Dibyakant Pradhan",
              role: "QA Tester",
              bio: "Old CMS profile",
            }
          : member,
      ),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);
    const divyakant = content.team.members.filter((member) => member.name === "Divyakant Pradhan");

    expect(divyakant).toHaveLength(1);
    expect(divyakant[0]).toMatchObject({
      role: "Frontend & SEO Management",
      group: "Tech",
      photo: "/profile-picture/divyakant-pradhan.jpeg",
      bio: [
        "Frontend & SEO Management",
        "Frontend Management: Contributes to frontend management and ongoing website improvements.",
        "SEO Optimization: Works on website SEO to improve its visibility in search.",
        "Website Quality Assurance: Supports quality checks across the website.",
        "Testing: Tests site functionality and helps identify issues.",
        "Performance Improvement: Focuses on improving site performance.",
        "User Experience: Works to ensure visitors have a smooth experience.",
      ].join("\n"),
      visible: true,
    });
    expect(content.team.members.some((member) => member.name === "Dibyakant Pradhan")).toBe(false);
  });

  it("updates only the requested Media roles in stale valid CMS data", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.map((member) =>
        member.name === "Subhaprakash Das" || member.name === "Shantanu Das"
          ? { ...member, role: "Content Creator" }
          : member,
      ),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);

    for (const [name, role] of [
      ["Subhaprakash Das", "Videographer & Cinematographer"],
      ["Shantanu Das", "Videographer"],
    ]) {
      const before = cmsTeam.members.find((member) => member.name === name);
      const after = content.team.members.find((member) => member.name === name);
      expect(after?.role).toBe(role);
      expect(after && { ...after, role: before?.role }).toEqual(before);
    }
    expect(content.team.members.filter(
      (member) => member.name !== "Subhaprakash Das" && member.name !== "Shantanu Das",
    )).toEqual(cmsTeam.members.filter(
      (member) => member.name !== "Subhaprakash Das" && member.name !== "Shantanu Das",
    ));
  });

  it("updates only Disha Palai's Instagram link in stale valid CMS data", () => {
    const cmsTeam = {
      ...DEFAULT_CONTENT.team,
      members: DEFAULT_CONTENT.team.members.map((member) =>
        member.name === "Disha Palai"
          ? { ...member, link: "https://www.instagram.com/donnaa.__/" }
          : member,
      ),
    };
    const { content } = mergeContent([{ key: "team", data: cmsTeam }]);
    const before = cmsTeam.members.find((member) => member.name === "Disha Palai");
    const after = content.team.members.find((member) => member.name === "Disha Palai");

    expect(after?.link).toBe("https://www.instagram.com/donnaa.______?dmpr=emU5c253ZHg1cHBv");
    expect(after && { ...after, link: before?.link }).toEqual(before);
    expect(content.team.members.filter((member) => member.name !== "Disha Palai")).toEqual(
      cmsTeam.members.filter((member) => member.name !== "Disha Palai"),
    );
  });

  it("falls back for an invalid block without touching the others", () => {
    const { content, fallbacks } = mergeContent([
      { key: "hero", data: { badge: 42 } },
      { key: "cta", data: { ...DEFAULT_CONTENT.cta, intro: "Changed" } },
    ]);
    expect(content.hero).toEqual(DEFAULT_CONTENT.hero);
    expect(fallbacks).toContain("hero");
    expect(content.cta.intro).toBe("Changed");
  });

  it("renders every navbar-mapped section even when a stale layout row hides them", () => {
    const stale = DEFAULT_CONTENT.layout.sections.map((section) =>
      ["about", "services", "events", "why", "team", "contact"].includes(section.id)
        ? { ...section, visible: false }
        : section,
    );
    const { content } = mergeContent([{ key: "layout", data: { sections: stale } }]);
    const rendered = content.layout.sections.filter(sectionIsVisible);
    const ids = rendered.map((section) => section.id);
    const at = (id: (typeof ids)[number]) => ids.indexOf(id);

    for (const id of ["hero", "about", "services", "events", "why", "team", "contact"]) {
      expect(ids).toContain(id);
    }
    expect(at("about")).toBe(at("hero") + 1);
    expect(at("services")).toBe(at("about") + 1);
    expect(at("events")).toBe(at("services") + 1);
    expect(at("why")).toBeGreaterThan(at("events"));
    expect(at("team")).toBeGreaterThan(at("why"));
    expect(at("contact")).toBe(ids.length - 1);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("links", () => {
  it.each(["#team", "/freelance/final-year-projects", "https://wa.me/917751061743", "tel:+917751061743", "mailto:hi@sys-arena.co.in"])("allows %s", (v) => {
    expect(href.safeParse(v).success).toBe(true);
  });
  it.each(["javascript:alert(1)", "http://example.com", "data:text/html,x", "//example.com", " "])("rejects %s", (v) => {
    expect(href.safeParse(v).success).toBe(false);
  });
});

describe("splitHighlights", () => {
  it("marks *starred* words", () => {
    expect(splitHighlights("Find your next *match*")).toEqual([
      { text: "Find your next ", highlight: false },
      { text: "match", highlight: true },
    ]);
  });
  it("leaves text without stars alone", () => {
    expect(splitHighlights("Plain")).toEqual([{ text: "Plain", highlight: false }]);
  });
});
