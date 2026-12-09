import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Badge, ButtonLink, Eyebrow, Grid, Section } from "@/components/ui/design";
import { DOCUMENT_HUE, SAMPLE_FINDS } from "@/lib/constants/landing-samples";
import type recentMessages from "@/messages/fr/landing-recent.json";
import { CtaBoard } from "./CtaBoard";
import "./CtaBanner.css";

const FEATURED = SAMPLE_FINDS[0];
/** Sample id that has texts in landingRecent.items. */
const FEATURED_ID = FEATURED.id as keyof (typeof recentMessages)["items"];
/** Parsed once at module load (no Date construction during render). */
const FEATURED_AT = new Date(`${FEATURED.date}T12:00:00Z`);

/**
 * Final call to action: a full-bleed signal band with a ruled title, the two
 * entry points (lost / found) and an isometric board of recent declarations.
 * The band stays bright in both themes (see the scoped tokens in CtaBanner.css).
 */
export function CtaBanner() {
  const t = useTranslations("landingCta");
  const recent = useTranslations("landingRecent");
  const kinds = useTranslations("documentTypes");
  const format = useFormatter();

  return (
    <Section aria-labelledby="cta-title" className="lp-cta bg-signal text-on-signal" surfaceClassName="lp-cta-surface">
      <Grid className="relative gap-y-8 md:gap-y-0">
        <div className="col-span-full grid justify-items-start gap-6 md:col-span-9 md:row-start-1">
          <Eyebrow tone="ink" hue="signal">
            {t("eyebrow")}
          </Eyebrow>
          <h2 id="cta-title" className="t-h1 ruled lp-cta-title w-full">
            {t("titleLine1")}
            <br />
            {t("titleLine2")}
          </h2>
        </div>

        <div className="col-span-full grid content-end justify-items-start gap-6 md:col-span-4 md:col-start-1 md:row-start-2 md:pt-10">
          <p className="t-body">{t("body")}</p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/services?tab=lost" variant="onSignal">
              {t("lostCta")}
            </ButtonLink>
            <ButtonLink href="/services?tab=found" variant="outline" arrow>
              {t("foundCta")}
            </ButtonLink>
          </div>
        </div>

        <div className="lp-cta-visual col-span-full min-w-0 md:col-start-6 md:-col-end-1 md:row-start-2">
          <div className="grid justify-items-center gap-2 md:justify-items-start">
            <article className="lp-cta-tag relative z-1 grid w-full gap-1.5 bg-paper px-3 py-2.5 text-ink md:absolute md:top-0 md:right-(--gutter)">
              <div className="flex items-center gap-2.5">
                <Badge hue={DOCUMENT_HUE[FEATURED.kind]}>{kinds(FEATURED.kind)}</Badge>
                <time className="t-mono-xs text-dim" dateTime={FEATURED.date}>
                  {format.dateTime(FEATURED_AT, { day: "numeric", month: "short", year: "numeric" })}
                </time>
                <ArrowUpRight className="ml-auto" />
              </div>
              <Link href="/services?tab=found" className="lp-cta-headline t-small line-clamp-2 min-h-[2.8em]">
                <span className="sr-only">{t("tagContext")}: </span>
                {recent(`items.${FEATURED_ID}.title`)}
              </Link>
            </article>
            <CtaBoard className="lp-cta-scene" />
          </div>
        </div>
      </Grid>
    </Section>
  );
}
