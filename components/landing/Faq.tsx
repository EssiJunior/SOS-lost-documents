import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLink, Badge, DisplayHeader, Section, type Hue } from "@/components/ui/design";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";
import "./Faq.css";

/** FAQ entries, in display order (numbered 02–06 after the featured guide). */
const FAQ_ITEMS: readonly { id: "cost" | "documents" | "privacy" | "found" | "retrieve"; hue: Hue }[] = [
  { id: "cost", hue: "mint" },
  { id: "documents", hue: "amber" },
  { id: "privacy", hue: "violet" },
  { id: "found", hue: "signal" },
  { id: "retrieve", hue: "coral" },
];

/** Pixel grid of the guide cover: filled column by column, top to bottom. */
const COLS = 16;
const ROWS = 6;
const DONE_CELLS = 45;
const PIXELS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const row = Math.floor(i / COLS);
  const col = i % COLS;
  const order = col * ROWS + row;
  return order < DONE_CELLS ? "done" : order === DONE_CELLS ? "here" : "todo";
});

/** "Les bonnes questions": featured guide card + numbered accordion of answers. */
export function Faq() {
  const t = useTranslations("landingFaq");

  const items: FaqItem[] = FAQ_ITEMS.map(({ id, hue }, i) => ({
    id,
    hue,
    number: String(i + 2).padStart(2, "0"),
    question: t(`items.${id}.question`),
    answer: t(`items.${id}.answer`),
    kind: t(`items.${id}.kind`),
    readTime: t(`items.${id}.readTime`),
  }));

  return (
    <Section id="faq" aria-labelledby="faq-title">
      <DisplayHeader
        id="faq-title"
        title={t("title")}
        text={t("text")}
        actions={
          <>
            <ArrowLink href="/services?tab=lost">{t("actions.declare")}</ArrowLink>
            <ArrowLink href="/contact">{t("actions.contact")}</ArrowLink>
          </>
        }
      />

      <div className="layout-grid lp-faq-body">
        <div className="lp-faq-featured">
          <article className="lp-faq-card">
            <div className="lp-faq-cover" aria-hidden>
              <div className="lp-faq-coverTop">
                <Badge tone="paper">{t("featured.badge")}</Badge>
                <span className="t-mono-xs">{t("featured.number")}</span>
              </div>
              <p className="lp-faq-kicker">
                <span>{t("featured.kicker")}</span>
              </p>
              <div className="lp-faq-coverFoot">
                <ul className="lp-faq-legend">
                  <li>
                    <i data-c="done" />
                    {t("featured.legend.done")}
                  </li>
                  <li>
                    <i data-c="here" />
                    {t("featured.legend.here")}
                  </li>
                  <li>
                    <i data-c="todo" />
                    {t("featured.legend.todo")}
                  </li>
                </ul>
                <div className="lp-faq-field">
                  <div className="lp-faq-pixels" style={{ "--cols": COLS, "--rows": ROWS } as CSSProperties}>
                    {PIXELS.map((state, i) => (
                      <i key={i} data-c={state} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lp-faq-cardBody">
              <h3 className="t-h4">
                <Link href="/services?tab=lost" className="lp-faq-cardLink">
                  {t("featured.title")}
                </Link>
              </h3>
              <p className="t-small text-grey-5">{t("featured.summary")}</p>
              <p className="t-mono-s text-dim lp-faq-meta">
                <span>{t("featured.readTime")}</span>
                <span>{t("featured.category")}</span>
              </p>
            </div>
          </article>
        </div>

        <FaqAccordion items={items} label={t("listLabel")} />
      </div>
    </Section>
  );
}
