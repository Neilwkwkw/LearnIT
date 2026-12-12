"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdminNavigation } from "@/components/admin/AdminNavigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function AdminShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const dialog = drawerRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();
  }, [open]);

  const closeDrawer = () => {
    if (drawerRef.current?.open) drawerRef.current.close();
    setOpen(false);
    window.requestAnimationFrame(() => openButtonRef.current?.focus());
  };

  const navigation = (
    <AdminNavigation
      onNavigate={() => {
        closeDrawer();
      }}
    />
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white/85 p-5 backdrop-blur-xl lg:block">
        <Link
          href="/admin"
          aria-label="LearnIT Admin overview"
          className="inline-flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
        >
          <span className="brand-mark rounded-xl p-1">
            <Image src="/LearnIT.png" alt="" width={40} height={40} priority />
          </span>
          <div>
            <p className="font-bold text-slate-950">LearnIT</p>
            <p className="text-xs font-semibold text-green-700">Admin Demo</p>
          </div>
        </Link>
        {navigation}
      </aside>

      {open ? (
        <dialog
          ref={drawerRef}
          aria-modal="true"
          aria-label="Admin navigation drawer"
          onKeyDown={(event) => {
            if (event.key !== "Tab") return;
            const dialog = drawerRef.current;
            if (!dialog) return;
            const focusable = Array.from(
              dialog.querySelectorAll<HTMLElement>(
                'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
              ),
            ).filter((element) => element.offsetParent !== null);
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (
              event.shiftKey &&
              (document.activeElement === first ||
                !dialog.contains(document.activeElement))
            ) {
              event.preventDefault();
              last.focus();
            } else if (
              !event.shiftKey &&
              (document.activeElement === last ||
                !dialog.contains(document.activeElement))
            ) {
              event.preventDefault();
              first.focus();
            }
          }}
          onCancel={(event) => {
            event.preventDefault();
            closeDrawer();
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-slate-950/40"
        >
          <aside
            id="mobile-admin-navigation"
            className="relative h-full w-[280px] max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white/95 p-5 shadow-xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/admin"
                aria-label="LearnIT Admin overview"
                className="inline-flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
              >
                <span className="brand-mark rounded-xl p-1">
                  <Image src="/LearnIT.png" alt="" width={40} height={40} />
                </span>
                <div>
                  <p className="font-bold text-slate-950">LearnIT</p>
                  <p className="text-xs font-semibold text-green-700">
                    Admin Demo
                  </p>
                </div>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close admin navigation"
                onClick={closeDrawer}
                className="grid size-11 place-items-center rounded-md border border-slate-300 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            {navigation}
          </aside>
        </dialog>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 shadow-sm backdrop-blur-xl sm:px-6 lg:px-8">
          <button
            ref={openButtonRef}
            type="button"
            className="grid size-11 place-items-center rounded-md border border-slate-300 text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-admin-navigation"
            aria-label={
              open ? "Close admin navigation" : "Open admin navigation"
            }
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
          <p className="hidden text-sm font-semibold text-slate-700 lg:block">
            Administration Workspace
          </p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">
              Owner / Admin Demo
            </span>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
