/** Minimal centred shell for authentication screens: a paper card on the dotted page background. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="paper-dots flex flex-1 items-center justify-center px-(--gutter) py-12">
      <div className="w-full max-w-sm border border-grey-2 bg-paper p-6 text-ink md:p-8">{children}</div>
    </main>
  );
}
