import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/design";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.contact");
  return { title: t("metaTitle") };
}

export default function ContactPage() {
  const t = useTranslations("pages.contact");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} hue="violet" />
      <Section surfaceClassName="layout-grid py-12">
        <div className="col-span-full grid gap-6 md:grid-cols-2">
          <ContactForm />
          <ContactInfo />
        </div>
      </Section>
    </>
  );
}
