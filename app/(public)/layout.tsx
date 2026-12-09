import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/footer/SiteFooter";

/** Shared shell for all public pages (landing, services, about, contact). */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8">{children}</main>
      <SiteFooter />
    </>
  );
}
