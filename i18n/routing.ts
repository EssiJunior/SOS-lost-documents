import { defineRouting } from "next-intl/routing";

/**
 * Locales and URL strategy. French is the default and has no prefix
 * (/services), English is prefixed (/en/services).
 */
export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
});

export type AppLocale = (typeof routing.locales)[number];

/** Display names, each written in its own language (for the language switcher). */
export const LOCALE_NAMES: Record<AppLocale, string> = {
  fr: "Français",
  en: "English",
};
