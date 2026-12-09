import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Mentions légales" };

/** Legal notice: publisher, host, contact. Content to be provided by the owner. */
export default function LegalNoticePage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Mentions légales</h1>
      <Placeholder name="Contenu à rédiger">{"Éditeur du site, hébergeur, contact."}</Placeholder>
    </>
  );
}
