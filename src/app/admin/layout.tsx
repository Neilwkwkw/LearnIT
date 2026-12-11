import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminStateProvider } from "@/components/admin/AdminStateProvider";

export const metadata: Metadata = {
  title: "LearnIT Admin",
  description: "Demonstration administration interface for LearnIT.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminStateProvider>
      <AdminShell>{children}</AdminShell>
    </AdminStateProvider>
  );
}
