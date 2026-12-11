"use client";

import Link from "next/link";
import { PasswordField } from "@/components/auth/PasswordField";
import { passwordPolicyText } from "@/data/auth-prototype";

export function ResetPasswordForm() {
  return (
    <form noValidate>
      <div className="mb-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="status">
        Password reset is unavailable because no valid recovery authorization is available in this prototype.
      </div>
      <div className="space-y-5">
        <PasswordField
          id="reset-new-password"
          name="newPassword"
          label="New password"
          hint={passwordPolicyText}
          disabled
          placeholder="Unavailable"
        />
        <PasswordField
          id="reset-confirm-password"
          name="confirmPassword"
          label="Confirm new password"
          disabled
          placeholder="Unavailable"
        />
      </div>
      <button
        type="button"
        disabled
        className="mt-5 min-h-12 w-full rounded-md bg-slate-300 px-5 py-3 text-sm font-bold text-slate-600"
      >
        Reset unavailable
      </button>
      <div className="mt-5 space-y-3 text-center text-sm text-slate-600">
        <p>
          <Link href="/forgot-password" className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            Contact owner-assisted recovery
          </Link>
        </p>
        <p>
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
