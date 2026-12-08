/**
 * Core domain model: a declaration is either a LOST document (reported by its
 * holder) or a FOUND document (reported by whoever picked it up).
 * Mirrors the fields of the owner's HTML prototype, plus what a real service needs.
 */
import type { DocumentType } from "@/lib/constants/document-types";

export type DeclarationKind = "lost" | "found";

/** Lifecycle of a declaration, managed by admins. */
export type DeclarationStatus =
  | "open" // registered, waiting for a match
  | "matched" // at least one candidate match is under review
  | "returned" // document handed back to its holder
  | "closed"; // archived / withdrawn / expired

/** Optional identity details used to strengthen (never prove) a match. */
export interface SupplementalInfo {
  birthDate?: string; // ISO date
  birthPlace?: string;
  fatherName?: string;
  motherName?: string;
}

export interface Declaration extends SupplementalInfo {
  id: string;
  reference: string; // e.g. SOS-PERTE-20261208-AB12C (see lib/references.ts)
  kind: DeclarationKind;
  documentType: DocumentType;
  holderName: string; // as written on the document ("if legible" for found ones)
  city: string;
  eventDate?: string; // date of loss or of discovery
  place?: string; // place / circumstances
  // TODO(requirements): declarant contact (phone/email) so we can notify on a match.
  status: DeclarationStatus;
  createdAt: string;
  updatedAt: string;
}

/** Payload accepted from the public forms. */
export type DeclarationInput = Omit<
  Declaration,
  "id" | "reference" | "status" | "createdAt" | "updatedAt"
>;
