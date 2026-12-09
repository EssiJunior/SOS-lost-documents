"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, HUE_CLASS, cx, type Hue } from "@/components/ui/design";
import { ProcessStack, slabTop, type ProcessStepId } from "./ProcessStack";
import "./HowItWorks.css";

export type ProcessStep = {
  id: ProcessStepId;
  hue: Hue;
  name: string;
  description: string;
  /** "Étape 01 sur 05", already formatted. */
  position: string;
  demo: { title: string; state: string; rows: { key: string; value: string }[] };
  links: { href: string; label: string }[];
  measure: { label: string; text: string };
};

type ProcessExplorerProps = {
  steps: ProcessStep[];
  labels: { tablist: string; pause: string; play: string; links: string };
  className?: string;
};

/** Time each step stays on screen before the next one (also drives the demo rows). */
const DWELL_MS = 5600;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/**
 * "How it works" explorer: an isometric stack of the five steps with a tab
 * per step, and a panel in the step's hue. Steps advance on their own (timer
 * bar), pausing on hover, keyboard focus, hidden tab, off-screen, on request,
 * and never with reduced motion.
 */
export function ProcessExplorer({ steps, labels, className }: ProcessExplorerProps) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  // Paused until the observer says the explorer is on screen.
  const [inView, setInView] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const hidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const autoplay = !reducedMotion;
  const paused = !autoplay || userPaused || hovered || focused || hidden || !inView;

  const step = steps[active];
  const count = steps.length;
  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = `${baseId}-panel`;

  const select = (index: number, focus = false) => {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key], true);
  };

  return (
    <div
      ref={rootRef}
      className={cx("lp-process", className)}
      data-paused={paused}
      style={{ "--dwell": `${DWELL_MS}ms` } as CSSProperties}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Only keyboard focus pauses: a mouse click on a tab leaves the timer running.
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="lp-process-stack">
        <ProcessStack layers={steps} active={active} onSelect={(index) => select(index)} />
        <div role="tablist" aria-label={labels.tablist} className="lp-process-tabs">
          {steps.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={tabId(index)}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                className={cx("lp-process-pick t-small", HUE_CLASS[item.hue])}
                style={{ "--y": slabTop(index) } as CSSProperties}
                onClick={() => select(index)}
                onKeyDown={onTabKeyDown}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(active)}
        className={cx("lp-process-panel bg-hue-light text-hue-black", HUE_CLASS[step.hue])}
      >
        <div className="lp-process-timer" aria-hidden>
          {autoplay && (
            <i key={active} className="lp-process-run lp-process-timer-fill" onAnimationEnd={() => select(active + 1)} />
          )}
        </div>

        {/* Keyed by step so the entry animation and the demo rows restart. */}
        <div key={step.id} className="lp-process-inner">
          <div className="grid content-start gap-2">
            <div className="flex items-center justify-between gap-4">
              <span className="t-mono-xs">{step.position}</span>
              {autoplay && (
                <button type="button" className="lp-process-toggle t-mono-xs" onClick={() => setUserPaused((value) => !value)}>
                  {userPaused ? labels.play : labels.pause}
                </button>
              )}
            </div>
            <h3 className="t-h3">{step.name}</h3>
            <p className="t-body">{step.description}</p>
          </div>

          <figure className="lp-process-demo">
            <figcaption className="lp-process-demo-head">
              <span className="t-mono-xs">{step.demo.title}</span>
              <span className="t-mono-xs lp-process-demo-state">{step.demo.state}</span>
            </figcaption>
            <ol className="lp-process-rows">
              {step.demo.rows.map((row, index) => (
                <li
                  key={row.key}
                  className="lp-process-run lp-process-row"
                  data-last={index === step.demo.rows.length - 1}
                  style={{ "--i": index, "--rows": step.demo.rows.length } as CSSProperties}
                >
                  <span className="lp-process-row-key">{row.key}</span>
                  <span className="lp-process-row-value">{row.value}</span>
                </li>
              ))}
            </ol>
          </figure>

          <ul className="lp-process-chips" aria-label={labels.links}>
            {step.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="lp-process-chip t-small">
                  {link.label}
                  <ArrowRight />
                </Link>
              </li>
            ))}
          </ul>

          <div className="lp-process-measure">
            <span className="t-mono-xs">{step.measure.label}</span>
            <span className="t-small">{step.measure.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
