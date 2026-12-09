"use client";

import { useTranslations } from "next-intl";
import { Monitor, Moon, Sun } from "@/components/ui/design/icons";
import { cx } from "@/components/ui/design/hue";
import { useTheme } from "./ThemeProvider";
import { THEMES, type Theme } from "./theme";

const ICONS: Record<Theme, typeof Sun> = { light: Sun, dark: Moon, system: Monitor };

/**
 * Light / Dark / System segmented control (a radio group). `showLabels`
 * prints the names next to the icons (mobile menu); otherwise they are
 * visually hidden but still announced.
 */
export function ThemeSwitcher({ showLabels = false, className }: { showLabels?: boolean; className?: string }) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  return (
    <div role="radiogroup" aria-label={t("label")} className={cx("inline-flex h-8 shadow-[inset_0_0_0_1px_var(--grey-3)]", showLabels && "h-10 w-full", className)}>
      {THEMES.map((option) => {
        const Icon = ICONS[option];
        const checked = theme === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={checked}
            title={t(option)}
            onClick={() => setTheme(option)}
            className={cx(
              "relative inline-flex flex-1 items-center justify-center gap-2 px-2.5 text-xs transition-colors duration-200",
              checked ? "bg-ink text-on-ink" : "text-ink hover:bg-grey-1",
            )}
          >
            <Icon width={14} height={14} />
            <span className={showLabels ? "" : "sr-only"}>{t(option)}</span>
          </button>
        );
      })}
    </div>
  );
}
