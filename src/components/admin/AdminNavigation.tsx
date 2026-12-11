"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const adminNavigation = [
  { label: "Overview", href: "/admin" },
  { label: "Courses", href: "/admin/courses" },
  { label: "Lessons", href: "/admin/lessons" },
  { label: "Exercises", href: "/admin/exercises" },
  { label: "Quizzes", href: "/admin/quizzes" },
  { label: "Students", href: "/admin/students" },
  { label: "Access Management", href: "/admin/access" },
  { label: "Activity", href: "/admin/activity" },
] as const;

export function AdminNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="mt-7 space-y-1" aria-label="Admin navigation">
      {adminNavigation.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
              active
                ? "bg-green-50 text-green-900"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            }`}
          >
            <span
              className={`h-5 w-1 rounded-full ${
                active ? "bg-green-700" : "bg-slate-200"
              }`}
              aria-hidden="true"
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
