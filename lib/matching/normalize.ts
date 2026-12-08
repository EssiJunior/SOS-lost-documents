/**
 * Normalise a free-text value for comparison:
 * strip accents (NFD), trim, collapse whitespace, uppercase.
 * Prototype: String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toUpperCase()
 */
export function normalize(value: string | undefined | null): string {
  void value;
  throw new Error("Not implemented");
}
