import type { Metadata } from "next";
import { DeclarationsTable } from "@/components/admin/DeclarationsTable";

export const metadata: Metadata = { title: "Déclarations" };

/** Registry of all lost & found declarations with filters and search. */
export default function DeclarationsPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Déclarations</h1>
      <DeclarationsTable />
    </>
  );
}
