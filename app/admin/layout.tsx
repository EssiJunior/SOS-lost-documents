import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminTopbar } from "@/components/layout/admin-topbar";

/**
 * Admin dashboard shell (sidebar + top bar).
 * TODO: call verifySession() here once auth is implemented (authoritative check).
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1">
      <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-4">
        <AdminSidebar />
      </aside>
      <div className="flex flex-1 flex-col">
        <AdminTopbar />
        <main className="flex flex-1 flex-col gap-6 p-6">{children}</main>
      </div>
    </div>
  );
}
