/** Hand-over of a found document to its holder, after a confirmed match. */
export type RestitutionStatus = "scheduled" | "completed" | "cancelled";

export interface Restitution {
  id: string;
  matchId: string;
  status: RestitutionStatus;
  location?: string; // where the document is kept / handed over
  scheduledAt?: string;
  completedAt?: string;
  verifiedBy?: string; // admin who performed the identity check
  notes?: string;
}
