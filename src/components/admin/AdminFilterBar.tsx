import type { ReactNode } from "react";

export function AdminFilterBar({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2 xl:grid-cols-4">
      {children}
    </div>
  );
}
