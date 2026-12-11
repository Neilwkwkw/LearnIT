import type { Metadata } from "next";
import { ActivateForm } from "@/components/auth/ActivateForm";
import { AuthShell } from "@/components/auth/AuthShell";

export const metadata: Metadata = {
  title: "Activate Paid Access | LearnIT",
  description: "Prototype paid account setup using an owner-issued activation key.",
};

export default function ActivatePage() {
  return (
    <AuthShell
      title="Set up paid access"
      description="Prepare a paid account using an activation key issued by the project owner."
    >
      <ActivateForm />
    </AuthShell>
  );
}
