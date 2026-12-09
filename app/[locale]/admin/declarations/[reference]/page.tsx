import type { Metadata } from "next";
import { DeclarationDetail } from "@/components/admin/DeclarationDetail";

export const metadata: Metadata = { title: "Détail du dossier" };

/** Single declaration, looked up by reference. */
export default function DeclarationDetailPage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Détail du dossier</h1>
      <DeclarationDetail />
    </>
  );
}
