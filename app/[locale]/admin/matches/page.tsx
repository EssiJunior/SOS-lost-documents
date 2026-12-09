import type { Metadata } from "next";
import { MatchCard } from "@/components/admin/MatchCard";

export const metadata: Metadata = { title: "Rapprochements" };

/** Run matching, review candidates, confirm or reject (human verification). */
export default function MatchesPage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Rapprochements</h1>
      <MatchCard />
    </>
  );
}
