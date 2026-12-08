import type { Metadata } from "next";
import { StatCard } from "@/components/admin/stat-card";
import { RecentActivity } from "@/components/admin/recent-activity";

export const metadata: Metadata = { title: "Vue d'ensemble" };

/** KPIs (pertes, trouvées, rapprochements en attente, restitutions) + recent activity. */
export default function AdminOverviewPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Vue d&apos;ensemble</h1>
      <StatCard />
      <RecentActivity />
    </>
  );
}
