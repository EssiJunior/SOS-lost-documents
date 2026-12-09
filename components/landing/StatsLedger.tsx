import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLink, ArrowRight, HUE_CLASS, RuleHeader, Section, cx, type Hue } from "@/components/ui/design";
import "./StatsLedger.css";

type StatId = "lost" | "found" | "matched" | "returned" | "delay" | "partners";

type StatRow = {
  id: StatId;
  value: number;
  hue: Hue;
  href: string;
};

/**
 * SAMPLE figures shown on the landing page (the UI labels them as sample data).
 * TODO: replace with real aggregates from lib/data (declarations, matches,
 * restitutions, partner drop-off points) and pass the real "updated at" date.
 */
const SAMPLE_STATS: readonly StatRow[] = [
  { id: "lost", value: 1284, hue: "amber", href: "/services?tab=lost" },
  { id: "found", value: 962, hue: "mint", href: "/services?tab=found" },
  { id: "matched", value: 611, hue: "signal", href: "/services?tab=track" },
  { id: "returned", value: 574, hue: "coral", href: "/services?tab=track" },
  { id: "delay", value: 48, hue: "violet", href: "/about" },
  { id: "partners", value: 37, hue: "signal", href: "/contact" },
];

/** Date the sample figures are said to be from (constant: no clock read in render). */
const SAMPLE_UPDATED_AT = new Date("2026-12-08T12:00:00Z");

/** "Les chiffres du service": ledger of key figures, one linked row each. */
export function StatsLedger() {
  const t = useTranslations("landingStats");
  const format = useFormatter();

  const date = format.dateTime(SAMPLE_UPDATED_AT, { day: "numeric", month: "short", year: "numeric" });

  return (
    <Section aria-labelledby="stats-title">
      <RuleHeader
        id="stats-title"
        title={t("title")}
        meta={t("meta", { date })}
        action={<ArrowLink href="/about">{t("action")}</ArrowLink>}
      />
      <div className="layout-grid">
        <ul className="lp-stats-ledger">
          {SAMPLE_STATS.map((row) => (
            <li key={row.id} className={cx("lp-stats-row", HUE_CLASS[row.hue])}>
              <p className="lp-stats-count">
                <span className="t-h3">{format.number(row.value)}</span>
                <span className="t-mono-xs text-dim">{t(`rows.${row.id}.unit`)}</span>
              </p>
              <div className="lp-stats-main">
                <h3 className="t-h5">
                  <Link href={row.href} className="lp-stats-link">
                    {t(`rows.${row.id}.title`)}
                  </Link>
                </h3>
                <p className="t-small text-grey-5">{t(`rows.${row.id}.description`)}</p>
              </div>
              <p className="t-mono-xs text-dim lp-stats-meta">
                <span className="lp-stats-kind">
                  <i aria-hidden />
                  {t(`rows.${row.id}.kind`)}
                </span>
                <span>{t(`rows.${row.id}.detail`)}</span>
              </p>
              <ArrowRight className="lp-stats-arrow" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
