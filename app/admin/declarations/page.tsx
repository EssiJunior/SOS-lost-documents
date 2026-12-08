import type { Metadata } from "next";
import { DeclarationsTable } from "@/components/admin/declarations-table";

export const metadata: Metadata = { title: "Déclarations" };

/** Registry of all lost & found declarations with filters and search. */
export default function DeclarationsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Déclarations</h1>
      <DeclarationsTable />
    </>
  );
}
