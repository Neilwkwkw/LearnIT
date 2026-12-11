"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { AuthFieldErrors, LoginMode } from "@/types";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordField } from "@/components/auth/PasswordField";

export function LoginForm() {
  const [mode, setMode] = useState<LoginMode>("trial");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthFieldErrors = {};
    if (!identifier.trim()) {
      nextErrors.identifier = mode === "trial" ? "Enter your username." : "Enter your activation key.";
    }
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setFeedback(
        "Prototype submission received. Real authentication is not available until backend integration. No account was accessed.",
      );
    }, 650);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 rounded-md border border-slate-300 bg-slate-50 p-1" role="tablist" aria-label="Login account type">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "trial"}
          className={`min-h-11 rounded px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${mode === "trial" ? "bg-white text-blue-800 shadow-sm" : "text-slate-600"}`}
          onClick={() => {
            setMode("trial");
            setErrors({});
            setFeedback("");
          }}
        >
          Trial Account
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "paid"}
          className={`min-h-11 rounded px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${mode === "paid" ? "bg-white text-blue-800 shadow-sm" : "text-slate-600"}`}
          onClick={() => {
            setMode("paid");
            setErrors({});
            setFeedback("");
          }}
        >
          Paid Account
        </button>
      </div>

      <div className="mt-5 space-y-5">
        <AuthInput
          id="login-identifier"
          name="identifier"
          label={mode === "trial" ? "Username" : "Activation key"}
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          error={errors.identifier}
          autoComplete={mode === "trial" ? "username" : "off"}
          placeholder={mode === "trial" ? "Enter username" : "Enter owner-issued key"}
        />
        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          autoComplete="current-password"
          placeholder="Enter password"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex min-h-11 items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="size-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            Remember me
          </label>
          <Link href="/forgot-password" className="min-h-11 content-center text-sm font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Forgot password?
          </Link>
        </div>
      </div>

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
        {submitting ? "Preparing prototype login..." : "Log in"}
      </button>

      <div className="mt-5 space-y-3 text-center text-sm text-slate-600">
        <p>
          Need a 7-day trial account?{" "}
          <Link href="/register" className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Create account
          </Link>
        </p>
        <p>
          Purchased access?{" "}
          <Link href="/activate" className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Set up paid account
          </Link>
        </p>
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-slate-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
          Return to Landing Page
        </Link>
      </div>
    </form>
  );
}
