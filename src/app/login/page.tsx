import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | LearnIT",
  description: "Prototype login for LearnIT trial and paid accounts.",
};

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" description="Choose the account type you use to sign in.">
      <LoginForm />
    </AuthShell>
  );
}
