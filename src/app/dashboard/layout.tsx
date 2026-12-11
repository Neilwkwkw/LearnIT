import type { ReactNode } from "react";
import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main>{children}</main>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
