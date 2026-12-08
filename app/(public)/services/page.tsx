import type { Metadata } from "next";
import { ServiceTabs } from "@/components/declarations/service-tabs";
import { PrivacyNotice } from "@/components/declarations/privacy-notice";
import { LostDeclarationForm } from "@/components/declarations/lost-declaration-form";
import { FoundDeclarationForm } from "@/components/declarations/found-declaration-form";
import { TrackDeclaration } from "@/components/declarations/track-declaration";
import { DeclarationReceipt } from "@/components/declarations/declaration-receipt";

export const metadata: Metadata = { title: "Déclarer / Rechercher" };

/**
 * Main functional page. Tabs (?tab=lost | found | track):
 * - declare a lost document
 * - declare a found document
 * - track an existing declaration by its reference
 * Matching itself runs server-side; results are reviewed by admins, not shown publicly.
 */
export default function ServicesPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Déclarer / Rechercher</h1>
      <ServiceTabs />
      <PrivacyNotice />
      <LostDeclarationForm />
      <FoundDeclarationForm />
      <TrackDeclaration />
      <DeclarationReceipt />
    </>
  );
}
