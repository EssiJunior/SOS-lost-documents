import type { Metadata } from "next";
import { RestitutionsTable } from "@/components/admin/RestitutionsTable";

export const metadata: Metadata = { title: "Restitutions" };

/** Hand-over of confirmed documents to their holders. */
export default function RestitutionsPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Restitutions</h1>
      <RestitutionsTable />
    </>
  );
}
