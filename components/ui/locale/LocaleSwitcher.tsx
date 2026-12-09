"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LOCALE_NAMES, routing } from "@/i18n/routing";
import { cx } from "@/components/ui/design/hue";

/**
 * FR / EN switch: one link per locale to the same page in that language.
 * `showLabels` spells the language names out (mobile menu).
 */
export function LocaleSwitcher({ showLabels = false, className }: { showLabels?: boolean; className?: string }) {
  const t = useTranslations("locale");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={cx("inline-flex h-8 shadow-[inset_0_0_0_1px_var(--grey-3)]", showLabels && "h-10 w-full", className)}>
      {routing.locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            aria-label={active ? LOCALE_NAMES[locale] : t("switchTo", { language: LOCALE_NAMES[locale] })}
            className={cx(
              "inline-flex flex-1 items-center justify-center px-2.5 font-mono text-xs uppercase tracking-[0.04em] transition-colors duration-200",
              active ? "bg-ink text-on-ink" : "text-ink hover:bg-grey-1",
            )}
          >
            {showLabels ? LOCALE_NAMES[locale] : locale}
          </Link>
        );
      })}
    </nav>
  );
}
