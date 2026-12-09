import type { ReactNode } from "react";
import { HUE_CLASS, cx, type Hue } from "./hue";

type BadgeProps = {
  children: ReactNode;
  hue?: Hue;
  /** hue (tinted, default), grey (neutral) or paper (on images and covers). */
  tone?: "hue" | "grey" | "paper";
  className?: string;
};

/** Tiny uppercase mono tag with a coloured dot (categories, statuses). */
export function Badge({ children, hue, tone = "hue", className }: BadgeProps) {
  return (
    <span className={cx("ds-badge", tone !== "hue" && `ds-badge--${tone}`, hue && HUE_CLASS[hue], className)}>
      <span className="ds-badge__dot" aria-hidden />
      {children}
    </span>
  );
}
