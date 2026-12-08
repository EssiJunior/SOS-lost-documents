import type { Declaration } from "@/types/declaration";
import type { MatchCandidate } from "@/types/match";

/**
 * Matching engine (pure, no I/O — unit-test it).
 *
 * Rules carried over from the prototype:
 * 1. A candidate requires same documentType AND identical normalised holderName (non-empty).
 * 2. Supplemental fields (birthDate, birthPlace, fatherName, motherName) are compared
 *    only when filled on BOTH sides -> agreements / conflicts.
 * 3. Level: any conflict -> "discrepancy"; else any agreement -> "to_review";
 *    else -> "unconfirmed".
 * A match is an indication only, never a proof of identity.
 *
 * TODO(requirements): fuzzy name matching (typos, name order), city proximity, date window.
 */
export function findMatchCandidates(
  lost: Declaration[],
  found: Declaration[],
): MatchCandidate[] {
  void lost;
  void found;
  throw new Error("Not implemented");
}
