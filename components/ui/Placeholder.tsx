/** Temporary scaffold block: shows which component goes where. Delete once all stubs are implemented. */
export function Placeholder({ name, children }: { name: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-grey-3 p-6 text-sm text-grey-5">
      <p className="font-semibold text-ink">{name}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}
