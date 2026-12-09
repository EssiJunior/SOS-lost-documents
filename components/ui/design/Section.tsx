import type { ComponentProps, ReactNode } from "react";
import { cx } from "./hue";

type SectionProps = ComponentProps<"section"> & {
  /** Classes for the inner centred surface. */
  surfaceClassName?: string;
};

/** Full-width page section with a centred, max-width surface inside. */
export function Section({ children, className, surfaceClassName, ...props }: SectionProps) {
  return (
    <section className={cx("w-full", className)} {...props}>
      <div className={cx("surface", surfaceClassName)}>{children}</div>
    </section>
  );
}

/** 6 / 12 column grid with page gutters (see layout-grid in globals.css). */
export function Grid({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "header" | "ul" | "ol" }) {
  return <Tag className={cx("layout-grid", className)}>{children}</Tag>;
}

/**
 * Separator between sections: a hairline ("rule"), a dotted band ("dots") or
 * a dotted band with stepped white blocks along its top edge ("steps").
 */
export function Spacer({ variant = "rule" }: { variant?: "rule" | "dots" | "steps" }) {
  return (
    <div className="w-full" aria-hidden>
      {variant === "rule" && <div className="ds-spacer-xs" />}
      {variant === "dots" && <div className="ds-spacer-s paper-dots" />}
      {variant === "steps" && (
        <div className="ds-steps paper-dots">
          <div className="ds-steps__grid layout-grid">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </div>
  );
}
