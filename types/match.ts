import type { SupplementalInfo } from "./declaration";

export type SupplementalField = keyof SupplementalInfo;

/**
 * Indicative level computed by the matching engine (same order as the prototype):
 * - "discrepancy": at least one supplemental field differs  -> ÉCART À VÉRIFIER
 * - "to_review":   supplemental fields compared and all agree -> CORRESPONDANCE À EXAMINER
 * - "unconfirmed": no supplemental field on both sides       -> IDENTITÉ NON CONFIRMÉE
 */
export type MatchLevel = "discrepancy" | "to_review" | "unconfirmed";

/** Human decision taken by an admin on a candidate match. */
export type MatchReviewStatus = "pending" | "confirmed" | "rejected";

export interface MatchCandidate {
  lostId: string;
  foundId: string;
  level: MatchLevel;
  agreements: SupplementalField[];
  conflicts: SupplementalField[];
}

export interface Match extends MatchCandidate {
  id: string;
  reviewStatus: MatchReviewStatus;
  reviewedBy?: string; // admin user id
  reviewedAt?: string;
  notes?: string;
  createdAt: string;
}
