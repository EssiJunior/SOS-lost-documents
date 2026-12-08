import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = { title: "Paramètres" };

/** Service configuration. */
export default function SettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Paramètres</h1>
      <SettingsForm />
    </>
  );
}
