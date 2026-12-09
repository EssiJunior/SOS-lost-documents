import { SiteHeader } from "@/components/layout/header/SiteHeader";
import { SiteFooter } from "@/components/layout/footer/SiteFooter";

/**
 * Shared shell for all public pages. <main> is full-bleed: pages build their
 * own bands with <Section> / layout-grid (components/ui/design).
 */
export default function PublicLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex w-full flex-1 flex-col">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
