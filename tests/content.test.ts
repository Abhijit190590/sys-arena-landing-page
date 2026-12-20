import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { splitHighlights } from "@/lib/content/highlights";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { mergeContent, placeNewSections } from "@/lib/content/merge";
import { href } from "@/lib/content/primitives";
import { BLOCK_KEYS, schemas, type BlockKey } from "@/lib/content/schema";
import { buildSeedSql } from "@/lib/content/seed-sql";

const SEED_FILE = fileURLToPath(new URL("../supabase/migrations/20261217010100_cms_content_seed.sql", import.meta.url));

describe("built-in content", () => {
  it.each(BLOCK_KEYS)("block %s passes its schema", (key) => {
    expect(schemas[key].safeParse(DEFAULT_CONTENT[key]).success).toBe(true);
  });

  it("puts every team member in a known group", () => {
    const groups = new Set(DEFAULT_CONTENT.team.groups.map((g) => g.name));
    for (const m of DEFAULT_CONTENT.team.members) expect(groups.has(m.group)).toBe(true);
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
    expect(ids.slice(0, 3)).toEqual(["hero", "intro", "marquee"]);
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
    expect(out.find((s) => s.id === "intro")).toEqual({ id: "intro", visible: true });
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

  it("falls back for an invalid block without touching the others", () => {
    const { content, fallbacks } = mergeContent([
      { key: "hero", data: { badge: 42 } },
      { key: "cta", data: { ...DEFAULT_CONTENT.cta, intro: "Changed" } },
    ]);
    expect(content.hero).toEqual(DEFAULT_CONTENT.hero);
    expect(fallbacks).toContain("hero");
    expect(content.cta.intro).toBe("Changed");
  });
});

describe("links", () => {
  it.each(["#team", "https://wa.me/917751061743", "tel:+917751061743", "mailto:hi@sys-arena.co.in"])("allows %s", (v) => {
    expect(href.safeParse(v).success).toBe(true);
  });
  it.each(["javascript:alert(1)", "http://example.com", "data:text/html,x", " "])("rejects %s", (v) => {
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
