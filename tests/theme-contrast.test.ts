import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(fileURLToPath(new URL("../src/app/globals.css", import.meta.url)), "utf8");

function palette(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const block = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...block.matchAll(/--c-([\w-]+):\s*(#[0-9a-f]{6}|rgba?\([^)]*\))/gi)].map((m) => [m[1]!, m[2]!]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

// Text colours used for body copy, labels and accent text, on every background they sit on.
// "label" is left out on purpose: it is below 4.5:1, so it is for decoration only, never for text.
const TEXT = ["fg", "muted", "lavender", "cyan", "fuchsia"];
const BACKGROUNDS = ["page", "deep", "surface"];
const PREMIUM_TEXT = ["gold"];
const PREMIUM_BACKGROUNDS = ["page", "deep"];

describe("Charcoal Teal x Luxury Metallic theme", () => {
  const p = palette(":root");

  it("uses the requested brand palette", () => {
    expect(p).toMatchObject({
      "charcoal-teal": "#0b1a1d",
      "deep-teal": "#102428",
      "imperial-teal": "#176b68",
      "ocean-jade": "#39958b",
      "muted-seafoam": "#8bafa7",
      "platinum-silver": "#c8d5d1",
      "pearl-ivory": "#f2f1e9",
      "antique-champagne": "#bba477",
      mint: "#58b5a2",
      "soft-cyan": "#a8d8d4",
      "warm-peach": "#e8b89a",
    });
  });

  it("defines every colour", () => {
    for (const k of [...TEXT, ...BACKGROUNDS, "elevated", "line", "violet", "indigo", "live", "live-fg"]) {
      expect(p[k]).toBeDefined();
    }
  });

  it.each(TEXT.flatMap((t) => BACKGROUNDS.map((b) => [t, b] as const)))("%s text on %s meets AA (4.5:1)", (t, b) => {
    expect(contrast(p[t]!, p[b]!)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(PREMIUM_TEXT.flatMap((t) => PREMIUM_BACKGROUNDS.map((b) => [t, b] as const)))("%s text on %s meets AA (4.5:1)", (t, b) => {
    expect(contrast(p[t]!, p[b]!)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the Live badge readable", () => {
    expect(contrast(p["live-fg"]!, p.live!)).toBeGreaterThanOrEqual(4.5);
  });
});
