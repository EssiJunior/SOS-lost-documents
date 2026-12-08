import type { Metadata } from "next";
import { RestitutionsTable } from "@/components/admin/restitutions-table";

export const metadata: Metadata = { title: "Restitutions" };

/** Hand-over of confirmed documents to their holders. */
export default function RestitutionsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Restitutions</h1>
      <RestitutionsTable />
    </>
  );
}
