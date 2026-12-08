import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/users-table";

export const metadata: Metadata = { title: "Utilisateurs" };

/** Admin/agent accounts (superadmin only). */
export default function UsersPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-brand">Utilisateurs</h1>
      <UsersTable />
    </>
  );
}
