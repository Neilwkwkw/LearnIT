"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { AuthFieldErrors } from "@/types";
import { AuthInput } from "@/components/auth/AuthInput";

export function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState("");
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthFieldErrors = {};
    if (!identifier.trim()) {
      nextErrors.identifier = "Enter your username or activation key.";
    }
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setFeedback(
        "Prototype recovery request noted. No account was identified and no recovery request was delivered. Contact the project owner directly for password assistance.",
      );
    }, 650);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-5 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
        Password recovery is owner-assisted. LearnIT does not send email reset links in this prototype.
      </div>
      <AuthInput
        id="recovery-identifier"
        name="identifier"
        label="Username or activation key"
        value={identifier}
        onChange={(event) => setIdentifier(event.target.value)}
        error={errors.identifier}
        autoComplete="off"
        placeholder="Enter account identifier"
      />
      {feedback ? (
        <p className="mt-5 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900" role="status" aria-live="polite">
          {feedback}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="mt-5 min-h-12 w-full rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
      >
        {submitting ? "Preparing prototype request..." : "Continue recovery"}
      </button>
      <div className="mt-5 space-y-3 text-center text-sm text-slate-600">
        <p>
          Remembered your password?{" "}
          <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Back to Login
          </Link>
        </p>
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-slate-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
          Return to Landing Page
        </Link>
      </div>
    </form>
  );
}
