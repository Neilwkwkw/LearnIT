"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { AuthFieldErrors } from "@/types";
import { passwordPolicyText, validatePassword } from "@/data/auth-prototype";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordField } from "@/components/auth/PasswordField";

export function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthFieldErrors = {};
    if (!fullName.trim()) nextErrors.fullName = "Enter your full name.";
    if (!username.trim()) {
      nextErrors.username = "Enter a username.";
    } else if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(username.trim())) {
      nextErrors.username = "Use 3–30 characters: letters, numbers, periods, underscores, or hyphens.";
    }
    if (!password) {
      nextErrors.password = "Create a password.";
    } else {
      const passwordErrors = validatePassword(password);
      if (passwordErrors.length > 0) {
        nextErrors.password = passwordErrors.join(". ") + ".";
      }
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!acceptedTerms) nextErrors.terms = "Accept the Terms and Conditions to continue.";

    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setFeedback(
        "Prototype submission received. Real registration and 7-day trial activation require backend integration. No account or trial was created.",
      );
    }, 650);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="space-y-5">
        <AuthInput
          id="register-full-name"
          name="fullName"
          label="Full name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={errors.fullName}
          autoComplete="name"
          placeholder="Enter full name"
        />
        <AuthInput
          id="register-username"
          name="username"
          label="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          error={errors.username}
          hint="3–30 characters; letters, numbers, periods, underscores, or hyphens."
          autoComplete="username"
          placeholder="Choose a username"
        />
        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          hint={passwordPolicyText}
          autoComplete="new-password"
          placeholder="Create a password"
        />
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
          placeholder="Re-enter password"
        />

        <div>
          <label className="flex min-h-11 items-start gap-3 text-sm leading-6 text-slate-700">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              aria-describedby={errors.terms ? "register-terms-error" : undefined}
              aria-invalid={Boolean(errors.terms)}
              className="mt-1 size-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            <span>
              I accept the Terms and Conditions and understand this is a prototype registration flow.
            </span>
          </label>
          {errors.terms ? (
            <p id="register-terms-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
              {errors.terms}
            </p>
          ) : null}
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
        {submitting ? "Preparing prototype registration..." : "Create trial account"}
      </button>

      <div className="mt-5 space-y-3 text-center text-sm text-slate-600">
        <p>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Log in
          </Link>
        </p>
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-slate-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
          Return to Landing Page
        </Link>
      </div>
    </form>
  );
}
