import type { Metadata } from "next";
import { StudentDashboard } from "@/components/dashboard/StudentDashboard";

export const metadata: Metadata = {
  title: "Mock Access Dashboard | LearnIT",
  description: "Prototype access status and activation key interface for LearnIT.",
};

export default function DashboardPage() {
  return <StudentDashboard />;
}
