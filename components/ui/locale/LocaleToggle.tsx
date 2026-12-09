"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LOCALE_NAMES, routing } from "@/i18n/routing";
import { cx } from "@/components/ui/design/hue";

/**
 * Compact language switch for the header: a single 32px button that links to
 * the same page in the other language (there are only two locales).
 */
export function LocaleToggle({ className }: { className?: string }) {
  const t = useTranslations("locale");
  const current = useLocale();
  const pathname = usePathname();
  const target = routing.locales.find((l) => l !== current) ?? routing.defaultLocale;

  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      aria-label={t("switchTo", { language: LOCALE_NAMES[target] })}
      title={t("switchTo", { language: LOCALE_NAMES[target] })}
      className={cx(
        "inline-flex size-8 items-center justify-center font-mono text-xs uppercase tracking-[0.04em] text-ink shadow-[inset_0_0_0_1px_var(--grey-3)] transition-colors duration-200 hover:bg-ink hover:text-on-ink",
        className,
      )}
    >
      <span lang={target}>{target}</span>
    </Link>
  );
}
