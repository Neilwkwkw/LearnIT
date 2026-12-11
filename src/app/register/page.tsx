import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Trial Account | LearnIT",
  description: "Prototype registration for a LearnIT 7-day trial account.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create a trial account"
      description="Prepare a 7-day trial prototype account. No real account or trial will be created."
    >
      <RegisterForm />
    </AuthShell>
  );
}
