import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | LearnIT",
  description: "Owner-assisted password recovery prototype for LearnIT.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Recover your password"
      description="Password recovery is handled by the project owner. LearnIT does not send email reset links."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
