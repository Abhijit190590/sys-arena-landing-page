export type Theme = "dark" | "light";

/** Where the visitor's choice is kept on their device. */
export const THEME_STORAGE_KEY = "sys-arena-theme";

/** Browser bar colour for each mode, matching its warm ivory background. */
export const THEME_BAR_COLOR: Record<Theme, string> = { dark: "#F7F3EA", light: "#FFFCF6" };
