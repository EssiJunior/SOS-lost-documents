import type { DeclarationKind } from "@/types/declaration";

/**
 * Human-readable file reference given to the declarant.
 * Format (prototype): SOS-PERTE-YYYYMMDD-XXXXX / SOS-TROUVEE-YYYYMMDD-XXXXX
 * Must be unique (enforce in the data layer) and is NOT an official document.
 */
export function generateReference(kind: DeclarationKind, date = new Date()): string {
  void kind;
  void date;
  throw new Error("Not implemented");
}
