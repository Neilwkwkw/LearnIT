"use client";

import { useEffect, useRef, type RefObject } from "react";

export function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
  restoreFocusRef,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  restoreFocusRef?: RefObject<HTMLElement | null>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    cancelRef.current?.focus();
  }, [open]);

  const closeWith = (action: () => void) => {
    if (dialogRef.current?.open) dialogRef.current.close();
    action();
    window.requestAnimationFrame(() =>
      restoreFocusRef?.current?.focus(),
    );
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="admin-confirm-title"
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        closeWith(onCancel);
      }}
      className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 id="admin-confirm-title" className="text-xl font-bold text-slate-950">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {description}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={() => closeWith(onCancel)}
            className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => closeWith(onConfirm)}
            className="min-h-11 rounded-md bg-red-700 px-4 py-2 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
