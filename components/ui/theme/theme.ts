/** Shared theme constants (used by the inline script and the provider). */
export const THEMES = ["light", "dark", "system"] as const;
export type Theme = (typeof THEMES)[number];
export type ResolvedTheme = Exclude<Theme, "system">;

export const THEME_STORAGE_KEY = "sos-theme";

export const isTheme = (value: unknown): value is Theme => THEMES.includes(value as Theme);
