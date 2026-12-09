import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/UsersTable";

export const metadata: Metadata = { title: "Utilisateurs" };

/** Admin/agent accounts (superadmin only). */
export default function UsersPage() {
  return (
    <>
      <h1 className="text-ink">Utilisateurs</h1>
      <UsersTable />
    </>
  );
}
