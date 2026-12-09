"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Monitor, Moon, Sun } from "@/components/ui/design/icons";
import { cx } from "@/components/ui/design/hue";
import { useTheme } from "./ThemeProvider";
import { THEMES, type Theme } from "./theme";

const ICONS: Record<Theme, typeof Sun> = { light: Sun, dark: Moon, system: Monitor };

/**
 * Compact theme picker for the header: one 32px icon button showing the
 * current choice, opening a small Light / Dark / System menu. Closes on
 * choice, Escape or a click outside; arrow keys move between options.
 */
export function ThemeMenu({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const Current = ICONS[theme];

  useEffect(() => {
    if (!open) return;
    // Focus the checked option when the menu opens.
    rootRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (option: Theme) => {
    setTheme(option);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onMenuKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitemradio"]')];
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={rootRef} className={cx("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t("current", { theme: t(theme) })}
        title={t("current", { theme: t(theme) })}
        onClick={() => setOpen((v) => !v)}
        className={cx(
          "inline-flex size-8 items-center justify-center text-ink shadow-[inset_0_0_0_1px_var(--grey-3)] transition-colors duration-200 hover:bg-grey-1",
          open && "bg-grey-1",
        )}
      >
        <Current width={15} height={15} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={t("label")}
          onKeyDown={onMenuKey}
          className="absolute top-[calc(100%+6px)] right-0 z-10 grid min-w-36 bg-paper p-1 shadow-[inset_0_0_0_1px_var(--grey-3),0_8px_24px_rgb(0_0_0/0.12)]"
        >
          {THEMES.map((option) => {
            const Icon = ICONS[option];
            const checked = theme === option;
            return (
              <button
                key={option}
                type="button"
                role="menuitemradio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => choose(option)}
                className={cx(
                  "flex h-8 items-center gap-2.5 px-2.5 text-left text-sm transition-colors duration-150",
                  checked ? "bg-ink text-on-ink" : "text-ink hover:bg-grey-1 focus-visible:bg-grey-1",
                )}
              >
                <Icon width={14} height={14} />
                {t(option)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
