import type { Metadata } from "next";
import { MatchCard } from "@/components/admin/match-card";

export const metadata: Metadata = { title: "Rapprochements" };

/** Run matching, review candidates, confirm or reject (human verification). */
export default function MatchesPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Rapprochements</h1>
      <MatchCard />
    </>
  );
}
