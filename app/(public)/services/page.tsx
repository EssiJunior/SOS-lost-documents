import type { Metadata } from "next";
import { ServiceTabs } from "@/components/declarations/ServiceTabs";
import { PrivacyNotice } from "@/components/declarations/PrivacyNotice";
import { LostDeclarationForm } from "@/components/declarations/LostDeclarationForm";
import { FoundDeclarationForm } from "@/components/declarations/FoundDeclarationForm";
import { TrackDeclaration } from "@/components/declarations/TrackDeclaration";
import { DeclarationReceipt } from "@/components/declarations/DeclarationReceipt";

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
      <h1 className="text-secondary dark:text-primary">Déclarer / Rechercher</h1>
      <ServiceTabs />
      <PrivacyNotice />
      <LostDeclarationForm />
      <FoundDeclarationForm />
      <TrackDeclaration />
      <DeclarationReceipt />
    </>
  );
}
