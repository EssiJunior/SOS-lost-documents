import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "./icons";
import { cx } from "./hue";

export type ButtonVariant = "primary" | "outline" | "secondary" | "onInk" | "onSignal";

type StyleProps = {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Stretch to the container width. */
  full?: boolean;
  /** Trailing arrow that nudges right on hover. */
  arrow?: boolean;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "",
  outline: "ds-btn--outline",
  secondary: "ds-btn--secondary",
  onInk: "ds-btn--on-ink",
  onSignal: "ds-btn--on-signal",
};

export function buttonClass({ variant = "primary", size = "md", full }: StyleProps, className?: string) {
  return cx("ds-btn", VARIANT_CLASS[variant], size === "sm" && "ds-btn--sm", full && "ds-btn--full", className);
}

function Content({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="ds-btn__arrow" />}
    </>
  );
}

/** Square button with a colour wipe on hover. Renders a <button>. */
export function Button({ variant, size, full, arrow, className, children, type = "button", ...props }: StyleProps & ComponentProps<"button">) {
  return (
    <button type={type} className={buttonClass({ variant, size, full }, className)} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}

/** Same look as Button, for navigation (locale-aware Link). */
export function ButtonLink({ variant, size, full, arrow, className, children, ...props }: StyleProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClass({ variant, size, full }, className)} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </Link>
  );
}
