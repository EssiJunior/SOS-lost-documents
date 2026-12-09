import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLink, Grid, HUE_CLASS, RuleHeader, Section, cx } from "@/components/ui/design";
import { DOCUMENT_HUE, SAMPLE_FINDS } from "@/lib/constants/landing-samples";
import type recentMessages from "@/messages/fr/landing-recent.json";
import "./RecentFinds.css";

/** Sample ids that have texts in landingRecent.items. */
type ItemId = keyof (typeof recentMessages)["items"];

const FOUND_HREF = "/services?tab=found";

/** Parsed once at module load (no Date construction during render). */
const FINDS = SAMPLE_FINDS.map((find) => ({ ...find, id: find.id as ItemId, at: new Date(`${find.date}T12:00:00Z`) }));
const LATEST = FINDS.reduce((latest, find) => (find.at > latest ? find.at : latest), FINDS[0].at);

/** "Pièces retrouvées récemment": latest found documents as a ruled news list. */
export function RecentFinds() {
  const t = useTranslations("landingRecent");
  const kinds = useTranslations("documentTypes");
  const format = useFormatter();

  const meta = t("meta", { date: format.dateTime(LATEST, { day: "numeric", month: "short" }), count: FINDS.length });

  return (
    <Section aria-labelledby="recent-finds-title">
      <RuleHeader
        id="recent-finds-title"
        title={t("title")}
        meta={meta}
        action={<ArrowLink href={FOUND_HREF}>{t("allLink")}</ArrowLink>}
      />
      <Grid>
        <ul className="col-span-full md:col-start-2 md:-col-end-1">
          {FINDS.map((find) => (
            <li key={find.id} className={cx("lp-recent-row", HUE_CLASS[DOCUMENT_HUE[find.kind]])}>
              <p className="lp-recent-rail t-mono-xs text-dim">
                <time dateTime={find.date}>{format.dateTime(find.at, { day: "numeric", month: "short", year: "numeric" })}</time>
                <span>{kinds(find.kind)}</span>
              </p>
              <div className="lp-recent-main">
                <p className="lp-recent-by t-mono-xs text-grey-5">
                  <span>{find.city}</span>
                  <span>· {t(`items.${find.id}.place`)}</span>
                  <span className="text-dim">· {t("number", { number: find.masked })}</span>
                </p>
                <h3 className="t-h6">
                  <Link href={FOUND_HREF} className="lp-recent-link">
                    {t(`items.${find.id}.title`)}
                  </Link>
                </h3>
                <p className="t-small text-grey-5">{t(`items.${find.id}.summary`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Grid>
    </Section>
  );
}
