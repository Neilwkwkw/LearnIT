import type { ReactNode } from "react";

export function LoadingState({ label = "Loading dashboard content" }: { label?: string }) {
  return (
    <div className="animate-pulse rounded-lg border border-slate-200 bg-white p-5" role="status" aria-label={label}>
      <div className="h-4 w-32 rounded bg-slate-200" />
      <div className="mt-4 h-20 rounded bg-slate-100" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
      <h3 className="font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "Dashboard content unavailable",
  action,
}: {
  title?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-5" role="alert">
      <h3 className="font-bold text-red-950">{title}</h3>
      <p className="mt-2 text-sm text-red-800">This prototype state represents unavailable content. No request was made.</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
