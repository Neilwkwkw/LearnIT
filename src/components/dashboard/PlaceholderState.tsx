import Link from "next/link";

export function PlaceholderState({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-6">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Future feature</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950">{title}</h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
        This dashboard destination is a placeholder prototype and will be available in a future development phase.
      </p>
      <Link
        href="/dashboard"
        className="mt-7 inline-flex min-h-11 items-center justify-center rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
