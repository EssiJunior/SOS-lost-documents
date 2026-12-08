import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/placeholder";

export const metadata: Metadata = { title: "À propos" };

/** About: mission & vision, the problem addressed, team, partners, commitments. */
export default function AboutPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">À propos</h1>
      <Placeholder name="Mission & vision" />
      <Placeholder name="Le problème : pièces perdues, démarches longues" />
      <Placeholder name="Équipe" />
      <Placeholder name="Partenaires (mairies, commissariats…) — à confirmer" />
      <Placeholder name="Nos engagements : confidentialité, vérification humaine" />
    </>
  );
}
