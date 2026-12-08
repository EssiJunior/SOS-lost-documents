import type { Match, MatchReviewStatus } from "@/types/match";

export async function listMatches(reviewStatus?: MatchReviewStatus): Promise<Match[]> {
  void reviewStatus;
  throw new Error("Not implemented");
}

/** Recompute candidates with lib/matching and persist the new ones. */
export async function refreshMatches(): Promise<number> {
  throw new Error("Not implemented");
}

export async function reviewMatch(id: string, decision: MatchReviewStatus, reviewerId: string, notes?: string): Promise<void> {
  void id;
  void decision;
  void reviewerId;
  void notes;
  throw new Error("Not implemented");
}
