"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Badge, type Hue } from "@/components/ui/design";

export type HeroTickerItem = {
  id: string;
  kind: string;
  hue: Hue;
  /** ISO date for <time>. */
  date: string;
  /** Date already formatted for the locale. */
  dateLabel: string;
  title: string;
  /** Accessible name of the dot that selects this item. */
  dotLabel: string;
};

type HeroTickerProps = {
  items: HeroTickerItem[];
  title: string;
  dotsLabel: string;
  linkLabel: string;
  href: string;
};

/* Tab visibility as an external store (no setState in effects). */
function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
const isHidden = () => document.hidden;
const isHiddenOnServer = () => false;

/**
 * "Dernières pièces retrouvées": one find at a time, advanced by a 7 s timer
 * bar (its animationend moves to the next item). Pauses on hover / focus,
 * when the tab is hidden or the card is off-screen; under reduced motion the
 * bar does not run (see Hero.css), so it never advances on its own.
 */
export function HeroTicker({ items, title, dotsLabel, linkLabel, href }: HeroTickerProps) {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [held, setHeld] = useState({ hover: false, focus: false });
  const [visible, setVisible] = useState(true);
  const hidden = useSyncExternalStore(subscribeVisibility, isHidden, isHiddenOnServer);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const paused = held.hover || held.focus || hidden || !visible;

  const go = (next: number) => {
    if (next === index) return;
    setPrevious(index);
    setIndex(next);
  };

  return (
    <div
      ref={root}
      className="lp-hero-ticker"
      onMouseEnter={() => setHeld((h) => ({ ...h, hover: true }))}
      onMouseLeave={() => setHeld((h) => ({ ...h, hover: false }))}
      onFocus={() => setHeld((h) => ({ ...h, focus: true }))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld((h) => ({ ...h, focus: false }));
      }}
    >
      <div className="lp-hero-ticker-head">
        <p className="t-mono-xs text-grey-5">{title}</p>
        <div className="lp-hero-dots" role="group" aria-label={dotsLabel}>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="lp-hero-dot"
              aria-label={item.dotLabel}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>

      <div className="lp-hero-timer" aria-hidden>
        <i
          key={index}
          style={{ animationPlayState: paused ? "paused" : "running" }}
          onAnimationEnd={() => go((index + 1) % items.length)}
        />
      </div>

      <div
        className="lp-hero-stack"
        data-moved={previous !== null ? "" : undefined}
        data-back={previous !== null && index < previous && !(previous === items.length - 1 && index === 0) ? "" : undefined}
      >
        {items.map((item, i) => {
          const state = i === index ? "active" : i === previous ? "leaving" : "idle";
          return (
            <div key={item.id} className="lp-hero-item" data-state={state} inert={state !== "active"}>
              <div className="lp-hero-meta">
                <Badge hue={item.hue}>{item.kind}</Badge>
                <time className="t-mono-xs text-dim" dateTime={item.date}>
                  {item.dateLabel}
                </time>
              </div>
              <p className="t-h6">{item.title}</p>
              <Link href={href} className="lp-hero-link t-mono-xs text-grey-5">
                <span className="link-draw">{linkLabel}</span>
                <ArrowUpRight />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
