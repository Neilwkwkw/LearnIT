export function AdminStatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "green" | "amber" | "red" | "slate" | "neutral";
}) {
  const tones = {
    green: "bg-green-50 text-green-800 border-green-200",
    amber: "bg-amber-50 text-amber-900 border-amber-200",
    red: "bg-red-50 text-red-900 border-red-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    neutral: "bg-slate-50 text-slate-700 border-slate-200",
  };
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 py-1 text-xs font-bold ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
