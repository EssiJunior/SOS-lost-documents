"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { HEADER_NAV } from "@/lib/constants/site";
import { ButtonLink } from "@/components/ui/design";
import { cx } from "@/components/ui/design/hue";
import { ThemeMenu, ThemeSwitcher } from "@/components/ui/theme";
import { LocaleSwitcher } from "@/components/ui/locale/LocaleSwitcher";
import { LocaleToggle } from "@/components/ui/locale/LocaleToggle";
import { BrandMark } from "./BrandMark";
import "./SiteHeader.css";

/** Path part of an href ("/services?tab=track" → "/services"). */
const pathOf = (href: string) => href.split(/[?#]/)[0];

/**
 * Public header: sticky white bar with a hairline, brand on the left, links
 * in the middle (a signal-coloured bar slides to the hovered link), theme,
 * language and CTA on the right. It slides away while scrolling down and
 * comes back on the way up. Below 1025px: an ink menu button opens a full
 * screen sheet with numbered rows.
 */
export function SiteHeader() {
  const t = useTranslations("header");
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Active = the link points at this page (links with a query never match: reading
  // search params here would make every page dynamic).
  const isActive = (href: string) => !href.includes("?") && (pathname === href || pathname.startsWith(`${pathOf(href)}/`));

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile sheet: lock page scroll, close on Escape, return focus to the button.
  useEffect(() => {
    if (!open) return;
    const button = menuButtonRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  // Sliding highlight bar: measure the hovered/focused link and move the bar there.
  const moveBar = useCallback((target: HTMLElement | null) => {
    const list = linksRef.current;
    if (!list) return;
    if (!target) {
      list.dataset.bar = "off";
      return;
    }
    const wasOff = list.dataset.bar !== "on";
    const listBox = list.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    list.style.setProperty("--bar-x", `${box.left - listBox.left}px`);
    list.style.setProperty("--bar-y", `${box.top - listBox.top + 3}px`);
    list.style.setProperty("--bar-w", `${box.width}px`);
    list.style.setProperty("--bar-h", `${box.height - 6}px`);
    // Coming from "off", jump into place, then grow (no slide from the old spot).
    list.dataset.bar = wasOff ? "jump" : "on";
    if (wasOff) requestAnimationFrame(() => (list.dataset.bar = "on"));
  }, []);

  const onLinkEnter = (e: PointerEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => moveBar(e.currentTarget);

  return (
    <header className={cx("site-header", hidden && !open && "site-header--hidden")}>
      <a href="#main" className="site-header__skip">
        {t("skip")}
      </a>
      <div className="site-header__inner">
        <nav className="site-header__bar layout-grid" aria-label={t("primaryNav")}>
          <div className="site-header__brand">
            <Link href="/" className="site-header__logo" aria-label={t("home")} onClick={() => setOpen(false)}>
              <BrandMark />
              <span className="site-header__wordmark">SOS-Pièces</span>
            </Link>
          </div>

          <ul ref={linksRef} className="site-header__links" data-bar="off" onPointerLeave={() => moveBar(null)}>
            {HEADER_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={cx("site-header__link", active && "site-header__link--active")}
                    aria-current={active ? "page" : undefined}
                    onPointerEnter={onLinkEnter}
                    onFocus={onLinkEnter}
                    onBlur={() => moveBar(null)}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="site-header__actions">
            <ThemeMenu />
            <LocaleToggle />
            <ButtonLink href="/services?tab=lost" size="sm" arrow>
              {t("cta")}
            </ButtonLink>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className={cx("site-header__menu-button", open && "site-header__menu-button--open")}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
            <i aria-hidden />
            <i aria-hidden />
            <i aria-hidden />
          </button>
        </nav>
      </div>

      <div id="site-mobile-menu" className={cx("site-header__sheet", open && "site-header__sheet--open")} inert={!open} aria-label={t("menu")} role="dialog" aria-modal="true">
        <ul>
          {HEADER_NAV.map((item, i) => {
            const active = isActive(item.href);
            return (
              <li key={item.key} style={{ "--row": i } as CSSProperties}>
                <Link
                  href={item.href}
                  className={cx("site-header__sheet-link", active && "site-header__sheet-link--active")}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="t-mono-s text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h5">{t(`nav.${item.key}`)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="site-header__sheet-actions" style={{ "--row": HEADER_NAV.length } as CSSProperties}>
          <ThemeSwitcher showLabels />
          <LocaleSwitcher showLabels />
          <ButtonLink href="/services?tab=lost" full arrow className="site-header__sheet-cta" onClick={() => setOpen(false)}>
            {t("cta")}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
