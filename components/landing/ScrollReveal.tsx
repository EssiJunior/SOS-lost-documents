"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cx } from "@/components/ui/design";

/** Letters over which the dim-to-ink ramp is spread, so the reveal reads as a soft wave. */
const RAMP = 6;

type ScrollRevealProps = {
  text: string;
  className?: string;
};

/**
 * Paragraph whose letters go from faint to full ink as it scrolls through the
 * viewport. The container holds one --p variable (letters revealed so far);
 * each letter compares it with its own --i in CSS (see Manifesto.css), so a
 * frame costs a single style write. Screen readers get the plain sentence.
 */
export function ScrollReveal({ text, className }: ScrollRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  let index = 0;
  const words = text.split(/\s+/).filter(Boolean).map((word) => Array.from(word).map((char) => ({ char, i: index++ })));
  const total = index;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Letters only dim once the script runs: without JS the text stays fully legible.
    el.dataset.ready = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", String(total + RAMP));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const { top, height } = el.getBoundingClientRect();
      // 0 when the top enters at 85% of the viewport, 1 when the bottom reaches 40%.
      const start = vh * 0.85;
      const progress = Math.min(1, Math.max(0, (start - top) / (height + vh * 0.45)));
      el.style.setProperty("--p", (progress * (total + RAMP)).toFixed(2));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    let listening = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        listening = true;
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      } else if (!entry.isIntersecting && listening) {
        listening = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        update(); // settle on the final state for the side it left from
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [total]);

  return (
    <p ref={ref} className={cx("lp-manifesto-reveal", className)} style={{ "--ramp": RAMP } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((letters, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="lp-manifesto-word">
              {letters.map(({ char, i }) => (
                <span key={i} className="lp-manifesto-letter" style={{ "--i": i } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </p>
  );
}
