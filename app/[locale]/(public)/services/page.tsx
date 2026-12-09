import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/design";
import { ServiceTabs } from "@/components/declarations/ServiceTabs";
import { PrivacyNotice } from "@/components/declarations/PrivacyNotice";
import { LostDeclarationForm } from "@/components/declarations/LostDeclarationForm";
import { FoundDeclarationForm } from "@/components/declarations/FoundDeclarationForm";
import { TrackDeclaration } from "@/components/declarations/TrackDeclaration";
import { DeclarationReceipt } from "@/components/declarations/DeclarationReceipt";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.services");
  return { title: t("metaTitle") };
}

/**
 * Main functional page. Tabs (?tab=lost | found | track):
 * - declare a lost document
 * - declare a found document
 * - track an existing declaration by its reference
 * Matching itself runs server-side; results are reviewed by admins, not shown publicly.
 */
export default function ServicesPage() {
  const t = useTranslations("pages.services");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} hue="signal" />
      <Section surfaceClassName="layout-grid py-12">
        <div className="col-span-full grid gap-6">
          <ServiceTabs />
          <PrivacyNotice />
          <LostDeclarationForm />
          <FoundDeclarationForm />
          <TrackDeclaration />
          <DeclarationReceipt />
        </div>
      </Section>
    </>
  );
}
