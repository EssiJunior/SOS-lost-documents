/** Document types offered in the declaration forms (from the owner's prototype). */
export const DOCUMENT_TYPES = [
  "CNI",
  "Passeport",
  "Permis de conduire",
  "Carte scolaire / étudiant",
  "Acte d'état civil",
  "Autre document",
] as const;

export type DocumentType = (typeof DOCUMENT_TYPES)[number];
