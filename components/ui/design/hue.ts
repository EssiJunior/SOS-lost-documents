/** Category hues of the design system (see the hue-* utilities in globals.css). */
export type Hue = "signal" | "amber" | "mint" | "violet" | "coral";

/** Tailwind class that scopes --hue-* to one family. Static strings so Tailwind sees them. */
export const HUE_CLASS: Record<Hue, string> = {
  signal: "hue-signal",
  amber: "hue-amber",
  mint: "hue-mint",
  violet: "hue-violet",
  coral: "hue-coral",
};

/** Joins class names, skipping falsy values. */
export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
