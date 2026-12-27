import type { Config } from "tailwindcss";

// Components use these token names only. Arena palette values live in src/app/globals.css.
const token = (name: string) => `var(--c-${name})`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Keep every section aligned to a wide, responsive 92% viewport content area.
      maxWidth: { site: "92vw" },
      colors: Object.fromEntries(
        [
          "page", "deep", "surface", "elevated", "line", "fg", "muted", "label", "button-fg",
          "royal", "rose", "gold", "warm-white", "espresso", "taupe",
          "violet", "indigo", "lavender", "fuchsia", "cyan", "live", "live-fg",
          "obsidian", "forest", "emerald", "sage", "platinum", "ivory", "antique-gold", "shadow-green",
          "imperial-teal", "ocean-jade", "muted-seafoam", "platinum-silver", "pearl-ivory", "antique-champagne",
          "charcoal-teal", "deep-teal",
        ].map((n) => [n, token(n)]),
      ),
      fontFamily: {
        heading: ["var(--font-sans)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-sans)"],
      },
      boxShadow: {
        glow: "0 14px 34px -18px rgb(10 8 13 / 0.58)",
        button: "0 10px 28px -14px color-mix(in srgb, var(--c-violet) 18%, transparent)",
        nav: "0 8px 30px -12px var(--c-nav-shadow)",
      },
    },
  },
};

export default config;
