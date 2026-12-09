import type { ReactNode } from "react";
import { HUE_CLASS, cx, type Hue } from "./hue";

type EyebrowProps = {
  children: ReactNode;
  /** grey (default), ink (inverted), paper (outlined) or hue (tinted). */
  tone?: "grey" | "ink" | "paper" | "hue";
  /** Colour of the square marker (and of the tint when tone is "hue"). */
  hue?: Hue;
  className?: string;
};

/** Small mono label with a square marker, used above section titles. */
export function Eyebrow({ children, tone = "grey", hue, className }: EyebrowProps) {
  return (
    <span className={cx("ds-eyebrow", tone !== "grey" && `ds-eyebrow--${tone}`, hue && HUE_CLASS[hue], className)}>
      {children}
    </span>
  );
}
