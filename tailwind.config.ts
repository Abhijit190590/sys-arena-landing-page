import type { Config } from "tailwindcss";

// Components use these token names only. The values for dark and light mode are in src/app/globals.css.
const token = (name: string) => `var(--c-${name})`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Content width of event.sys-arena.co.in: max-w-6xl minus its lg:px-8 padding.
      maxWidth: { site: "68rem" },
      colors: Object.fromEntries(
        [
          "page", "deep", "surface", "line", "fg", "muted", "label",
          "violet", "indigo", "lavender", "fuchsia", "cyan", "live", "live-fg",
        ].map((n) => [n, token(n)]),
      ),
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 32px -6px rgb(124 58 237 / 0.45)",
        button: "0 8px 30px -10px rgb(124 58 237 / 0.7)",
        nav: "0 8px 30px -12px var(--c-nav-shadow)",
      },
    },
  },
};

export default config;
