"use client";

import { useCallback, useRef } from "react";
import { prefersReducedMotion, useScrollScrub, type ScrubRange } from "./useScrollScrub";

const SLATS_PER_COLOUR = 4;
const COLOURS = [1, 2, 3, 4] as const;

// Timeline: each slat grows over 0.1, next one starts 0.01 later, bottom slat first.
const SLAT_DURATION = 0.1;
const SLAT_STAGGER = 0.01;

/** From "shutter bottom hits viewport bottom" to "shutter bottom at 40% of viewport". */
const range: ScrubRange = (rect, vh) => ({ start: rect.bottom - vh, end: rect.bottom - 0.4 * vh });

/**
 * The 16 coloured slats above the footer. They grow upward one after another
 * (bottom first) as the footer scrolls into view. Fully drawn without JS or
 * with reduced motion.
 */
export function FooterShutter() {
  const ref = useRef<HTMLDivElement>(null);

  const render = useCallback((progress: number) => {
    const slats = ref.current?.children;
    if (!slats) return;
    const total = SLAT_DURATION + SLAT_STAGGER * (slats.length - 1);
    const time = progress * total;
    for (let i = 0; i < slats.length; i++) {
      const order = slats.length - 1 - i; // bottom slat starts first
      const local = Math.min(1, Math.max(0, (time - order * SLAT_STAGGER) / SLAT_DURATION));
      (slats[i] as HTMLElement).style.transform = `scaleY(${local})`;
    }
  }, []);

  useScrollScrub(ref, range, render, !prefersReducedMotion());

  return (
    <div ref={ref} className="site-footer__shutter" aria-hidden>
      {COLOURS.flatMap((colour) =>
        Array.from({ length: SLATS_PER_COLOUR }, (_, i) => (
          <div key={`${colour}-${i}`} className={`site-footer__slat site-footer__slat--${colour}`} />
        )),
      )}
    </div>
  );
}
