"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "My Courses", href: "/dashboard/my-courses" },
  { label: "Explore Courses", href: "/courses" },
  { label: "Practice", href: "/dashboard/practice" },
  { label: "Exercises", href: "/exercises" },
  { label: "Quizzes", href: "/quizzes" },
  { label: "Coding Playground", href: "/playground" },
  { label: "Progress", href: "/dashboard/progress" },
  { label: "Achievements", href: "/dashboard/achievements" },
  { label: "Profile", href: "/dashboard/profile" },
  { label: "Settings", href: "/dashboard/settings" },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", closeOnWideScreen);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("resize", closeOnWideScreen);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const links = (
    <nav className="mt-7 space-y-1" aria-label="Student dashboard navigation">
      {navigation.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              active ? "bg-green-50 text-green-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            }`}
            onClick={() => setOpen(false)}
          >
            <span className={`h-5 w-1 rounded-full ${active ? "bg-green-700" : "bg-slate-200"}`} aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white/85 p-5 backdrop-blur-xl lg:block">
        <Link href="/" className="brand-mark inline-flex rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700" aria-label="LearnIT home">
          <Image src="/LearnIT.png" alt="" width={90} height={90} priority className="h-12 w-12" />
        </Link>
        {links}
      </aside>

      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/40"
            aria-label="Close navigation drawer"
            onClick={() => setOpen(false)}
          />
          <aside id="mobile-dashboard-navigation" className="relative h-full w-[280px] max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white/95 p-5 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <Link href="/" className="brand-mark rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700" aria-label="LearnIT home">
                <Image src="/LearnIT.png" alt="" width={90} height={90} className="h-12 w-12" />
              </Link>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-md border border-slate-300 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                aria-label="Close navigation"
                onClick={() => setOpen(false)}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            {links}
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 shadow-sm backdrop-blur-xl sm:px-6 lg:px-8">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-slate-300 text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-dashboard-navigation"
            aria-label={open ? "Close dashboard navigation" : "Open dashboard navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
          <p className="hidden text-sm font-semibold text-slate-700 lg:block">Student Learning Workspace</p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">Prototype</span>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
