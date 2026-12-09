import type { Hue } from "@/components/ui/design/hue";

/**
 * SAMPLE DATA for the landing page until lib/data can list recent public
 * finds. Shape mirrors what a "recently found" query should return; texts
 * live in messages/<locale>/landing-recent.json under items.<id>.
 * Numbers are always masked: never show a full document number publicly.
 * TODO(data): replace with a lib/data query (published, anonymised finds).
 */
export type DocumentKind = "cni" | "passport" | "license" | "student" | "civil" | "other";

/** Category hue per document kind, shared by badges, rails and illustrations. */
export const DOCUMENT_HUE: Record<DocumentKind, Hue> = {
  cni: "signal",
  passport: "violet",
  license: "amber",
  student: "mint",
  civil: "coral",
  other: "signal",
};

export type SampleFind = {
  id: string;
  kind: DocumentKind;
  /** ISO date the find was declared. */
  date: string;
  city: string;
  /** Masked document number. */
  masked: string;
};

export const SAMPLE_FINDS: readonly SampleFind[] = [
  { id: "cni-mokolo", kind: "cni", date: "2026-12-08", city: "Yaoundé", masked: "•••• •••• 4521" },
  { id: "passport-akwa", kind: "passport", date: "2026-12-07", city: "Douala", masked: "•• •••• 0937" },
  { id: "license-bastos", kind: "license", date: "2026-12-07", city: "Yaoundé", masked: "•••• 7710" },
  { id: "student-ngoa", kind: "student", date: "2026-12-06", city: "Yaoundé", masked: "•••• 2208" },
  { id: "civil-bonamoussadi", kind: "civil", date: "2026-12-05", city: "Douala", masked: "•••• 3156" },
  { id: "cni-bafoussam", kind: "cni", date: "2026-12-04", city: "Bafoussam", masked: "•••• •••• 8804" },
];
