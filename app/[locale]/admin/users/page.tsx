import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/UsersTable";

export const metadata: Metadata = { title: "Utilisateurs" };

/** Admin/agent accounts (superadmin only). */
export default function UsersPage() {
  return (
    <>
      <h1 className="text-primary dark:text-tint">Utilisateurs</h1>
      <UsersTable />
    </>
  );
}
