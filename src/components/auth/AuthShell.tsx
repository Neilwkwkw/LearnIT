import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[.85fr_1.15fr]">
      <aside className="hidden border-r border-[#173f2c] bg-[#173f2c] px-10 py-10 lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="brand-mark inline-flex w-fit rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-label="LearnIT home">
          <Image src="/LearnIT.png" alt="" width={90} height={90} className="h-14 w-14" />
        </Link>
        <div className="max-w-md">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#a8cdb7]">Learn programming clearly</p>
          <p className="mt-4 text-4xl font-bold leading-tight text-white">
            Build your coding foundation one lesson at a time.
          </p>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Clear English explanations, practical exercises, and a focused path for new programmers.
          </p>
        </div>
        <p className="text-xs text-slate-500">LearnIT prototype authentication</p>
      </aside>

      <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-lg backdrop-blur-xl sm:p-8">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="brand-mark inline-flex rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700" aria-label="LearnIT home">
              <Image src="/LearnIT.png" alt="" width={90} height={90} className="h-14 w-14" />
            </Link>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
          <div className="mt-7">{children}</div>
        </div>
      </section>
    </main>
  );
}
