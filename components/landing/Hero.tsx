import { useFormatter, useTranslations } from "next-intl";
import { ButtonLink, Grid, Section } from "@/components/ui/design";
import { DOCUMENT_HUE, SAMPLE_FINDS } from "@/lib/constants/landing-samples";
import type recentMessages from "@/messages/fr/landing-recent.json";
import { HeroIllustration } from "./HeroIllustration";
import { HeroTicker, type HeroTickerItem } from "./HeroTicker";
import "./Hero.css";

/** Sample ids that have texts in landingRecent.items. */
type ItemId = keyof (typeof recentMessages)["items"];

const FOUND_HREF = "/services?tab=found";
const LOST_HREF = "/services?tab=lost";

/** Latest four finds, dates parsed once at module load (no Date in render). */
const FINDS = SAMPLE_FINDS.slice(0, 4).map((find) => ({ ...find, id: find.id as ItemId, at: new Date(`${find.date}T12:00:00Z`) }));

/** Landing hero: two-tone title, intro with the two main actions, isometric flow and a ticker of recent finds. */
export function Hero() {
  const t = useTranslations("landingHero");
  const recent = useTranslations("landingRecent");
  const kinds = useTranslations("documentTypes");
  const format = useFormatter();

  const items: HeroTickerItem[] = FINDS.map((find, i) => {
    const title = recent(`items.${find.id}.title`);
    return {
      id: find.id,
      kind: kinds(find.kind),
      hue: DOCUMENT_HUE[find.kind],
      date: find.date,
      dateLabel: format.dateTime(find.at, { day: "numeric", month: "short", year: "numeric" }),
      title,
      dotLabel: t("ticker.dot", { index: i + 1, total: FINDS.length, title }),
    };
  });

  const step = (key: "declare" | "find" | "verify" | "return") => ({ title: t(`illustration.${key}.title`), side: t(`illustration.${key}.side`) });

  return (
    <Section aria-labelledby="hero-title" className="bg-paper" surfaceClassName="lp-hero">
      <Grid className="lp-hero-title-row">
        <h1 id="hero-title" className="lp-hero-title t-display two-tone col-span-full">
          <span>{t("titleStrong")}</span>
          <span>{t("titleSoft")}</span>
        </h1>
      </Grid>

      <Grid className="lp-hero-stage">
        <div className="lp-hero-intro">
          <p className="t-body text-grey-5">{t("intro")}</p>
          <div className="lp-hero-ctas">
            <ButtonLink href={LOST_HREF} full arrow>
              {t("ctaLost")}
            </ButtonLink>
            <ButtonLink href={FOUND_HREF} variant="outline" full arrow>
              {t("ctaFound")}
            </ButtonLink>
          </div>
        </div>

        <div className="lp-hero-canvas">
          <HeroIllustration
            labels={{
              label: t("illustration.label"),
              declare: step("declare"),
              find: step("find"),
              match: {
                title: t("illustration.match.title"),
                side: t("illustration.match.side"),
                lost: t("illustration.match.lost"),
                found: t("illustration.match.found"),
                score: t("illustration.match.score"),
              },
              verify: step("verify"),
              return: step("return"),
            }}
          />
        </div>

        <div className="lp-hero-ticker-slot">
          <HeroTicker items={items} title={t("ticker.title")} dotsLabel={t("ticker.dots")} linkLabel={t("ticker.link")} href={FOUND_HREF} />
        </div>
      </Grid>
    </Section>
  );
}
