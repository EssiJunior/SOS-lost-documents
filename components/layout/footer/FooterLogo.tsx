"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { createPixelReveal } from "./pixelReveal";
import { prefersReducedMotion, useScrollScrub, type ScrubRange } from "./useScrollScrub";

const WORD = "SOS-PIÈCES";
// Drawing area (SVG viewBox and offscreen canvas share it so they line up).
const W = 1400;
const H = 330;
const FONT_SIZE = 250;
const TEXT_WIDTH = 1300; // word is stretched/squeezed to exactly this width
const BASELINE = 250;
const OUTLINE = 22; // dark outline around the letters
const SHADOW = { x: 10, y: 14 }; // hard "sticker" shadow offset

const FILL = "#eef5fb"; // tint
const INK = "#0a2442"; // darker than the footer navy, for outline + shadow

/** From "logo top at 85% of viewport" to "logo bottom at 45% of viewport". */
const range: ScrubRange = (rect, vh) => ({ start: rect.top - 0.85 * vh, end: rect.bottom - 0.45 * vh });

/** Draws the wordmark onto an offscreen canvas with the page's heading font. */
async function drawWordmark(fontFamily: string) {
  await document.fonts.load(`700 ${FONT_SIZE}px ${fontFamily}`);
  const canvas = document.createElement("canvas");
  const scale = 2; // supersample so the sharp version stays crisp
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.font = `700 ${FONT_SIZE}px ${fontFamily}`;
  ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";
  const stretch = TEXT_WIDTH / ctx.measureText(WORD).width;
  const x = (W - TEXT_WIDTH) / 2;

  const layer = (dx: number, dy: number, fill: string, stroke: string, width: number) => {
    ctx.save();
    ctx.translate(x + dx, BASELINE + dy);
    ctx.scale(stretch, 1);
    ctx.lineWidth = width / stretch;
    ctx.strokeStyle = stroke;
    ctx.strokeText(WORD, 0, 0);
    ctx.fillStyle = fill;
    ctx.fillText(WORD, 0, 0);
    ctx.restore();
  };
  layer(SHADOW.x, SHADOW.y, INK, INK, OUTLINE);
  layer(0, 0, FILL, INK, OUTLINE);
  return canvas;
}

/**
 * Big "SOS-PIÈCES" wordmark overlapping the shutter. As it scrolls in, it
 * assembles from coarse pixels into the sharp wordmark (pixel reveal).
 * Without JS or with reduced motion, the SVG version is shown as is.
 */
export function FooterLogo() {
  const t = useTranslations("footer");
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const revealRef = useRef<ReturnType<typeof createPixelReveal> | null>(null);
  const [ready, setReady] = useState(false);
  const [animate] = useState(() => !prefersReducedMotion());

  // Build the reveal once the footer gets close to the viewport.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!animate || !wrap || !canvas || !textRef.current) return;
    const fontFamily = getComputedStyle(textRef.current).fontFamily;
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        drawWordmark(fontFamily).then((source) => {
          if (cancelled) return;
          revealRef.current = createPixelReveal(canvas, source);
          resizeObserver = new ResizeObserver(() => revealRef.current?.resize());
          resizeObserver.observe(canvas);
          setReady(true);
        });
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(wrap);
    return () => {
      cancelled = true;
      observer.disconnect();
      resizeObserver?.disconnect();
    };
  }, [animate]);

  useScrollScrub(wrapRef, range, (p) => revealRef.current?.render(p), animate && ready);

  return (
    <div ref={wrapRef} className="site-footer__logo" data-pixel-ready={ready ? "" : undefined}>
      <svg className="site-footer__logo-frame" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("logoLabel")}>
        <g fontSize={FONT_SIZE} strokeLinejoin="round" strokeWidth={OUTLINE}>
          <text x={(W - TEXT_WIDTH) / 2 + SHADOW.x} y={BASELINE + SHADOW.y} textLength={TEXT_WIDTH} lengthAdjust="spacingAndGlyphs" fill={INK} stroke={INK}>
            {WORD}
          </text>
          <text ref={textRef} x={(W - TEXT_WIDTH) / 2} y={BASELINE} textLength={TEXT_WIDTH} lengthAdjust="spacingAndGlyphs" fill={FILL} stroke={INK} paintOrder="stroke">
            {WORD}
          </text>
        </g>
      </svg>
      <canvas ref={canvasRef} className="site-footer__logo-canvas" aria-hidden />
    </div>
  );
}
