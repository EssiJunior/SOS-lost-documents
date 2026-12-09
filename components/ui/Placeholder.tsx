/** Temporary scaffold block: shows which component goes where. Delete once all stubs are implemented. */
export function Placeholder({ name, children }: { name: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-500">
      <p className="font-mono font-semibold text-slate-700">{name}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}
