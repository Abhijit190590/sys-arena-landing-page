export type Theme = "dark" | "light";

/** Where the visitor's choice is kept on their device. */
export const THEME_STORAGE_KEY = "sys-arena-theme";

/** Browser bar colour for each mode, matching the logo-aligned dark surfaces. */
export const THEME_BAR_COLOR: Record<Theme, string> = { dark: "#07100F", light: "#0C2C2A" };
