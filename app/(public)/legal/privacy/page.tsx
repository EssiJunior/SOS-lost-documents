import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Politique de confidentialité" };

/** Privacy policy: data collected, purpose, retention, rights. Content to be written with the owner. */
export default function PrivacyPage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Politique de confidentialité</h1>
      <Placeholder name="Contenu à rédiger">{"Données collectées, finalités, durée de conservation, droits des personnes (voir docs/REQUIREMENTS.md, section 5)."}</Placeholder>
    </>
  );
}
