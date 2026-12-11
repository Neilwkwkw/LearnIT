"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { mockPaidAccess, mockTrialAccess, mockAccessNotifications } from "@/data/access-mock";
import type { AccessRecord } from "@/types";

const formatDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(`${date}T00:00:00`))
    : "Not applicable";

export function AccessDashboard({ compact = false }: { compact?: boolean }) {
  const [activeRecord, setActiveRecord] = useState<AccessRecord>(mockTrialAccess);
  const [modalOpen, setModalOpen] = useState(false);
  const activateAccessRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isTrial = activeRecord.accessType === "trial";

  const closeModal = () => {
    setModalOpen(false);
    window.requestAnimationFrame(() => activateAccessRef.current?.focus());
  };

  useEffect(() => {
    if (!modalOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [modalOpen]);

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className={compact ? "" : "mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-14"}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Mock dashboard</p>
          {compact ? (
            <h2 className="mt-3 text-xl font-bold text-slate-950">Access status</h2>
          ) : (
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Access status</h1>
          )}
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Prototype UI only. These records are sample access information and do not represent an actual account.
          </p>
        </div>
        <div className="inline-flex rounded-md border border-slate-200 bg-white p-1" aria-label="Mock access scenario">
          <button
            type="button"
            className={`rounded px-3 py-2 text-sm font-semibold ${isTrial ? "bg-blue-700 text-white" : "text-slate-600"}`}
            aria-pressed={isTrial}
            onClick={() => setActiveRecord(mockTrialAccess)}
          >
            Trial sample
          </button>
          <button
            type="button"
            className={`rounded px-3 py-2 text-sm font-semibold ${!isTrial ? "bg-blue-700 text-white" : "text-slate-600"}`}
            aria-pressed={!isTrial}
            onClick={() => setActiveRecord(mockPaidAccess)}
          >
            Paid sample
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-6" aria-labelledby="access-status-heading">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Current access type</p>
              <h2 id="access-status-heading" className="mt-1 text-2xl font-bold text-slate-950">
                {isTrial ? "7-day free trial" : "Paid access"}
              </h2>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${activeRecord.accessStatus === "expiring" ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"}`}>
              {activeRecord.accessStatus === "expiring" ? "Expiring soon" : activeRecord.accessStatus}
            </span>
          </div>

          {isTrial ? (
            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-sm text-slate-500">Remaining</p>
                <p className="mt-1 text-3xl font-bold text-slate-950">{activeRecord.trialRemainingDays}</p>
                <p className="text-sm text-slate-600">day remaining</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Trial start</p>
                <p className="mt-1 font-semibold text-slate-900">{formatDate(activeRecord.trialStartDate)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Trial expiration</p>
                <p className="mt-1 font-semibold text-slate-900">{formatDate(activeRecord.trialExpirationDate)}</p>
              </div>
            </div>
          ) : (
            <div className="mt-6 border-t border-slate-100 pt-6">
              <p className="text-sm text-slate-500">Paid access expiration</p>
              <p className="mt-1 text-lg font-bold text-slate-950">{formatDate(activeRecord.paidAccessExpirationDate)}</p>
              <p className="mt-2 text-sm text-slate-600">
                Mock paid access record. The owner-issued key itself is not validated in this prototype.
              </p>
            </div>
          )}
        </section>

        <aside className="rounded-lg border border-slate-200 bg-white p-6" aria-labelledby="paid-status-heading">
          <p className="text-sm text-slate-500">Paid access status</p>
          <h2 id="paid-status-heading" className="mt-1 text-xl font-bold text-slate-950">
            {activeRecord.paidAccessStatus === "active" ? "Paid access active (mock)" : "No paid key activated"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {activeRecord.paidAccessStatus === "active"
              ? "Mock record: paid access is active through the displayed expiration date."
              : "Paid access requires an owner-issued activation key. This prototype does not validate keys."}
          </p>
          <button
            ref={activateAccessRef}
            type="button"
            className="mt-5 min-h-11 w-full rounded-md bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            onClick={() => setModalOpen(true)}
          >
            Activate Access
          </button>
        </aside>
      </div>

      <section className="mt-5 grid gap-5 sm:grid-cols-2" aria-labelledby="notifications-heading">
        <div className="sm:col-span-2">
          <h2 id="notifications-heading" className="text-xl font-bold text-slate-950">Access notifications</h2>
        </div>
        {(isTrial
          ? mockAccessNotifications
          : mockAccessNotifications.filter((notification) => notification.tone === "info")
        ).map((notification) => (
          <article
            key={notification.title}
            className={`rounded-lg border p-5 ${notification.tone === "warning" ? "border-amber-200 bg-amber-50" : "border-slate-200 bg-white"}`}
          >
            <h3 className="font-bold text-slate-950">{notification.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{notification.message}</p>
          </article>
        ))}
      </section>

      {modalOpen ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-slate-950/50 px-5 py-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="activation-heading"
          onKeyDown={trapFocus}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-md max-h-[calc(100vh-2.5rem)] overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Prototype only</p>
                <h2 id="activation-heading" className="mt-2 text-xl font-bold text-slate-950">Activate access</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="grid size-11 place-items-center rounded-md border border-slate-300 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                aria-label="Close activation prototype"
                onClick={closeModal}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <label htmlFor="activation-key" className="mt-5 block text-sm font-semibold text-slate-900">
              Owner-issued activation key
            </label>
            <input
              id="activation-key"
              type="text"
              aria-describedby="activation-key-description"
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3 text-slate-950 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Enter key"
            />
            <p id="activation-key-description" className="mt-3 text-sm leading-6 text-slate-600">
              This input is a visual prototype. No key is validated or activation performed.
            </p>
            <button
              type="button"
              className="mt-5 min-h-11 w-full rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              onClick={closeModal}
            >
              Close prototype
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
