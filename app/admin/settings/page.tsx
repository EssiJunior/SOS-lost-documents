import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = { title: "Paramètres" };

/** Service configuration. */
export default function SettingsPage() {
  return (
    <>
      <h1 className="text-secondary dark:text-primary">Paramètres</h1>
      <SettingsForm />
    </>
  );
}
