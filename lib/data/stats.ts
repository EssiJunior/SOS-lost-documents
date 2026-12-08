export interface DashboardStats {
  lostCount: number;
  foundCount: number;
  pendingMatches: number;
  returnedCount: number;
}

/** Aggregates for the admin overview and the public stats strip. */
export async function getDashboardStats(): Promise<DashboardStats> {
  throw new Error("Not implemented");
}
