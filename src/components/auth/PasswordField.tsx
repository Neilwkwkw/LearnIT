"use client";

import { useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

export function PasswordField({
  id,
  label,
  error,
  hint,
  disabled,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-900">
        {label}
      </label>
      {hint ? (
        <div id={`${id}-hint`} className="mt-1 text-xs leading-5 text-slate-500">
          {hint}
        </div>
      ) : null}
      <div className="relative mt-2">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          disabled={disabled}
          className={`min-h-11 w-full rounded-md border bg-white px-3 pr-20 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
            error ? "border-red-500 focus:border-red-600" : "border-slate-300 focus:border-blue-700"
          }`}
          {...props}
        />
        <button
          type="button"
          disabled={disabled}
          className="absolute inset-y-0 right-2 my-auto min-h-11 px-2 text-xs font-bold text-slate-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
