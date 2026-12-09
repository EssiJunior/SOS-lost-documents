import { useTranslations } from "next-intl";
import { Eyebrow, Grid, Section } from "@/components/ui/design";
import { ScrollReveal } from "./ScrollReveal";
import "./Manifesto.css";

/** "Notre engagement": the service's promise, revealed letter by letter on scroll. */
export function Manifesto() {
  const t = useTranslations("landingManifesto");

  return (
    <Section aria-labelledby="manifesto-label" surfaceClassName="lp-manifesto">
      <Grid className="gap-y-6">
        <div id="manifesto-label" className="col-span-full md:col-span-3">
          <Eyebrow tone="ink" hue="signal">
            {t("eyebrow")}
          </Eyebrow>
        </div>
        <ScrollReveal text={t("text")} className="t-h3 col-span-full md:col-span-8 md:col-start-4" />
      </Grid>
    </Section>
  );
}
