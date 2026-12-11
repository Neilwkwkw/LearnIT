"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { AuthFieldErrors } from "@/types";
import { passwordPolicyText, validatePassword } from "@/data/auth-prototype";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordField } from "@/components/auth/PasswordField";

export function ActivateForm() {
  const [activationKey, setActivationKey] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthFieldErrors = {};
    if (!activationKey.trim()) nextErrors.activationKey = "Enter the activation key provided by the project owner.";
    if (!password) {
      nextErrors.password = "Create a password.";
    } else {
      const passwordErrors = validatePassword(password);
      if (passwordErrors.length > 0) nextErrors.password = passwordErrors.join(". ") + ".";
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setFeedback(
        "Prototype setup submitted. The key was not validated or redeemed and paid access was not activated. Backend integration is required.",
      );
    }, 650);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-5 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
        Use only an activation key issued personally by the project owner. Entering a key here does not activate paid access.
      </div>
      <div className="space-y-5">
        <AuthInput
          id="activation-key"
          name="activationKey"
          label="Activation key"
          value={activationKey}
          onChange={(event) => setActivationKey(event.target.value)}
          error={errors.activationKey}
          autoComplete="off"
          placeholder="Enter owner-issued key"
        />
        <PasswordField
          id="activation-password"
          name="password"
          label="Create password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          hint={passwordPolicyText}
          autoComplete="new-password"
          placeholder="Create a password"
        />
        <PasswordField
          id="activation-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
          placeholder="Re-enter password"
        />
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
        {submitting ? "Preparing prototype setup..." : "Prepare paid account"}
      </button>

      <div className="mt-5 space-y-3 text-center text-sm text-slate-600">
        <p>
          Already activated?{" "}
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
