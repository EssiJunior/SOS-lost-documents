import type { ReactNode } from "react";
import { HUE_CLASS, cx, type Hue } from "./hue";

/** Tinted panel with registration crosses on its corners. */
export function Plate({ children, hue, className }: { children: ReactNode; hue?: Hue; className?: string }) {
  return (
    <div className={cx("ds-plate", hue && HUE_CLASS[hue], className)}>
      <i className="ds-cross ds-cross--tl" aria-hidden />
      <i className="ds-cross ds-cross--tr" aria-hidden />
      <i className="ds-cross ds-cross--bl" aria-hidden />
      <i className="ds-cross ds-cross--br" aria-hidden />
      {children}
    </div>
  );
}
