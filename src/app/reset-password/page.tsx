import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | LearnIT",
  description: "Prototype password reset recovery-state interface.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Reset unavailable"
      description="Password changes require a valid recovery authorization. This prototype does not accept or create reset tokens."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
