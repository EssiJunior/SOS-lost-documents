import type { ReactNode } from "react";
import { cx } from "./hue";

type HeadingLevel = "h1" | "h2" | "h3";

/** Title, meta line and action on one row, over a rule ("News, with sources"). */
export function RuleHeader({ id, title, meta, action, as: H = "h2" }: { id?: string; title: ReactNode; meta?: ReactNode; action?: ReactNode; as?: HeadingLevel }) {
  return (
    <header className="ds-rule layout-grid">
      <div className="ds-rule__row">
        <H id={id} className="t-h3 ds-rule__title">
          {title}
        </H>
        {meta && <p className="t-mono-s text-dim">{meta}</p>}
        {action && <div className="ds-rule__action">{action}</div>}
      </div>
    </header>
  );
}

/** Eyebrow + title on the left, explanatory text on the right ("Topics"). */
export function SplitHeader({ id, eyebrow, title, aside, as: H = "h2" }: { id?: string; eyebrow?: ReactNode; title: ReactNode; aside?: ReactNode; as?: HeadingLevel }) {
  return (
    <header className="ds-split layout-grid">
      <div className="ds-split__main">
        {eyebrow}
        <H id={id} className="t-h3">
          {title}
        </H>
      </div>
      {aside && <div className="ds-split__aside t-body text-grey-5">{aside}</div>}
    </header>
  );
}

/** Big ruled title, then a sentence and links underneath ("Read the mechanism…"). */
export function DisplayHeader({ id, title, text, actions, as: H = "h2", className }: { id?: string; title: ReactNode; text?: ReactNode; actions?: ReactNode; as?: HeadingLevel; className?: string }) {
  return (
    <header className={cx("ds-display layout-grid", className)}>
      <H id={id} className="t-h2 ruled ds-display__title">
        {title}
      </H>
      {(text || actions) && (
        <div className="ds-display__foot">
          {text && <p className="t-body text-grey-5">{text}</p>}
          {actions && <div className="ds-display__actions">{actions}</div>}
        </div>
      )}
    </header>
  );
}

/** Two-tone headline: the first part in ink, the rest softened. */
export function TwoTone({ strong, soft }: { strong: ReactNode; soft: ReactNode }) {
  return (
    <span className="two-tone">
      <span>{strong}</span> {soft}
    </span>
  );
}
