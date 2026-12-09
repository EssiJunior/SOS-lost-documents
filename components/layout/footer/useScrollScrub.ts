"use client";

import { useEffect, useRef } from "react";

/** Document-space scroll positions (px) where progress is 0 and 1. */
export type ScrubRange = (rect: { top: number; bottom: number; height: number }, viewport: number) => {
  start: number;
  end: number;
};

/**
 * Scroll-scrubbed progress (0→1) for an element, smoothed so it trails the
 * scroll by ~0.3s like a GSAP `scrub: 0.3` ScrollTrigger. The end position is
 * clamped to the maximum scroll, so the effect always completes at the bottom
 * of the page. Disabled when `enabled` is false (e.g. reduced motion).
 */
export function useScrollScrub(
  ref: React.RefObject<HTMLElement | null>,
  range: ScrubRange,
  onProgress: (progress: number) => void,
  enabled = true,
) {
  const onProgressRef = useRef(onProgress);
  const rangeRef = useRef(range);
  useEffect(() => {
    onProgressRef.current = onProgress;
    rangeRef.current = range;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let target = 0;
    let current = -1; // forces a first render
    let frame = 0;
    let last = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const box = el.getBoundingClientRect();
      const rect = { top: box.top + window.scrollY, bottom: box.bottom + window.scrollY, height: box.height };
      const maxScroll = document.documentElement.scrollHeight - vh;
      const { start: rawStart, end: rawEnd } = rangeRef.current(rect, vh);
      const start = Math.max(0, Math.min(rawStart, maxScroll));
      const end = Math.min(rawEnd, maxScroll);
      const y = window.scrollY;
      target = end <= start ? (y >= end ? 1 : 0) : Math.min(1, Math.max(0, (y - start) / (end - start)));
    };

    const tick = (now: number) => {
      const dt = last ? (now - last) / 1000 : 1 / 60;
      last = now;
      current = current < 0 ? target : current + (target - current) * (1 - Math.exp(-dt / 0.1));
      if (Math.abs(target - current) < 0.0005) current = target;
      onProgressRef.current(current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const update = () => {
      measure();
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const resize = new ResizeObserver(update);
    resize.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      resize.disconnect();
    };
  }, [ref, enabled]);
}

/** True when the user asked for reduced motion (false during SSR). */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
