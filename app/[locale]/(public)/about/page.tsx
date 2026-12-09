import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/design";
import { Placeholder } from "@/components/ui/Placeholder";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.about");
  return { title: t("metaTitle") };
}

/** About: mission & vision, the problem addressed, team, partners, commitments. */
export default function AboutPage() {
  const t = useTranslations("pages.about");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} hue="mint" />
      <Section surfaceClassName="layout-grid py-12">
        <div className="col-span-full grid gap-6">
          <Placeholder name="Mission & vision" />
          <Placeholder name="Le problème : pièces perdues, démarches longues" />
          <Placeholder name="Équipe" />
          <Placeholder name="Partenaires (mairies, commissariats…) — à confirmer" />
          <Placeholder name="Nos engagements : confidentialité, vérification humaine" />
        </div>
      </Section>
    </>
  );
}
