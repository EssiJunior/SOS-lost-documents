import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/design";
import { Placeholder } from "@/components/ui/Placeholder";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.legalNotice");
  return { title: t("metaTitle") };
}

/** Legal notice: publisher, host, contact. Content to be provided by the owner. */
export default function LegalNoticePage() {
  const t = useTranslations("pages.legalNotice");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <Section surfaceClassName="layout-grid py-12">
        <div className="col-span-full md:col-span-8">
          <Placeholder name="Contenu à rédiger">{"Éditeur du site, hébergeur, contact."}</Placeholder>
        </div>
      </Section>
    </>
  );
}
