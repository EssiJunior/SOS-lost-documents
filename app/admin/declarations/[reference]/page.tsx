import type { Metadata } from "next";
import { DeclarationDetail } from "@/components/admin/declaration-detail";

export const metadata: Metadata = { title: "Détail du dossier" };

/** Single declaration, looked up by reference. */
export default function DeclarationDetailPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Détail du dossier</h1>
      <DeclarationDetail />
    </>
  );
}
