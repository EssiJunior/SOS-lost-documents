"use client";

import { useId, useState } from "react";
import { ArrowRight, HUE_CLASS, cx, type Hue } from "@/components/ui/design";

export type FaqItem = {
  id: string;
  hue: Hue;
  /** Two-digit display number ("02"). */
  number: string;
  question: string;
  answer: string;
  kind: string;
  readTime: string;
};

/** Numbered FAQ rows; each row is a disclosure button that expands its answer. */
export function FaqAccordion({ items, label }: { items: FaqItem[]; label: string }) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ol className="lp-faq-rows" start={2} aria-label={label}>
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${baseId}-${item.id}-q`;
        const panelId = `${baseId}-${item.id}-a`;
        return (
          <li key={item.id} className={cx("lp-faq-row", HUE_CLASS[item.hue])} data-open={open || undefined}>
            <div className="lp-faq-head">
              <span className="t-mono-s text-dim" aria-hidden>
                {item.number}
              </span>
              <div className="lp-faq-main">
                <h3 className="t-h6">
                  <button
                    type="button"
                    id={buttonId}
                    className="lp-faq-trigger"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    {item.question}
                  </button>
                </h3>
                <p className="t-mono-xs text-dim lp-faq-meta">
                  <span className="lp-faq-kind">
                    <i aria-hidden />
                    {item.kind}
                  </span>
                  <span>{item.readTime}</span>
                </p>
              </div>
              <ArrowRight className="lp-faq-arrow" />
            </div>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="lp-faq-panel">
              <div className="lp-faq-panelInner">
                <p className="t-small text-grey-5 lp-faq-answer">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
