import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/design";
import { Placeholder } from "@/components/ui/Placeholder";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.privacy");
  return { title: t("metaTitle") };
}

/** Privacy policy: data collected, purpose, retention, rights. Content to be written with the owner. */
export default function PrivacyPage() {
  const t = useTranslations("pages.privacy");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <Section surfaceClassName="layout-grid py-12">
        <div className="col-span-full md:col-span-8">
          <Placeholder name="Contenu à rédiger">
            {"Données collectées, finalités, durée de conservation, droits des personnes (voir docs/REQUIREMENTS.md, section 5)."}
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
