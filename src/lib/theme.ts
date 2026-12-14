export type Theme = "dark" | "light";

/** Where the visitor's choice is kept on their device. */
export const THEME_STORAGE_KEY = "sys-arena-theme";

/** Browser bar colour for each mode, matching the deep background. */
export const THEME_BAR_COLOR: Record<Theme, string> = { dark: "#060912", light: "#eef0f6" };
