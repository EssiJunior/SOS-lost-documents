/** Minimal centered shell for authentication screens. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-tint p-4 dark:bg-primary/20">
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
