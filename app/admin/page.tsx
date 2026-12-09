import type { Metadata } from "next";
import { StatCard } from "@/components/admin/StatCard";
import { RecentActivity } from "@/components/admin/RecentActivity";

export const metadata: Metadata = { title: "Vue d'ensemble" };

/** KPIs (pertes, trouvées, rapprochements en attente, restitutions) + recent activity. */
export default function AdminOverviewPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Vue d&apos;ensemble</h1>
      <StatCard />
      <RecentActivity />
    </>
  );
}
