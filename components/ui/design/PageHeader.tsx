import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { cx, type Hue } from "./hue";

type PageHeaderProps = {
  /** Short mono label above the title. */
  eyebrow: ReactNode;
  /** The page's h1. */
  title: ReactNode;
  /** Optional introduction under the title. */
  lead?: ReactNode;
  /** Colour of the eyebrow marker. */
  hue?: Hue;
  id?: string;
  className?: string;
};

/**
 * Opening band of an inner page: eyebrow, h1 and an optional lead, on the
 * page grid, closed by a hairline. Follow it with <Section> blocks.
 */
export function PageHeader({ eyebrow, title, lead, hue, id, className }: PageHeaderProps) {
  return (
    <header className={cx("w-full border-b border-grey-2", className)}>
      <div className="surface layout-grid gap-y-6 pt-12 pb-10 md:pt-20 md:pb-14">
        <div className="col-span-full">
          <Eyebrow hue={hue}>{eyebrow}</Eyebrow>
        </div>
        <h1 id={id} className="t-h1 col-span-full text-ink md:col-span-10">
          {title}
        </h1>
        {lead && <p className="t-body col-span-full max-w-2xl text-grey-5 md:col-span-8">{lead}</p>}
      </div>
    </header>
  );
}
