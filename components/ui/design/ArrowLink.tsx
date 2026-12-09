import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "./icons";
import { cx } from "./hue";

/** Text link with an underline that draws in and an arrow that nudges right. */
export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={cx("ds-arrow-link", className)} {...props}>
      <span className="link-draw">{children}</span>
      <ArrowRight className="ds-btn__arrow" />
    </Link>
  );
}
