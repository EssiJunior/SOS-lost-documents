import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "./routing";

/** Reads the [locale] root param; unavailable outside the page tree (e.g. server actions). */
async function segmentLocale() {
  try {
    return await rootLocale();
  } catch {
    return undefined;
  }
}

/**
 * Per-request i18n config. The locale comes from the [locale] root segment via
 * next/root-params, which keeps pages statically renderable with
 * cacheComponents (no headers() read).
 */
export default getRequestConfig(async ({ locale, requestLocale }) => {
  const candidate = locale ?? (await segmentLocale()) ?? (await requestLocale);
  const resolved = hasLocale(routing.locales, candidate) ? candidate : routing.defaultLocale;

  return {
    locale: resolved,
    messages: (await import(`../messages/${resolved}/index.ts`)).default,
    timeZone: "Africa/Douala",
  };
});
