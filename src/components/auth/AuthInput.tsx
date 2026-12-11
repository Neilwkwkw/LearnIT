import type { InputHTMLAttributes, ReactNode } from "react";

export function AuthInput({
  id,
  label,
  error,
  hint,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
}) {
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
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`mt-2 min-h-11 w-full rounded-md border bg-white px-3 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
          error ? "border-red-500 focus:border-red-600" : "border-slate-300 focus:border-blue-700"
        }`}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
