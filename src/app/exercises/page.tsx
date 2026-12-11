import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ExerciseCatalog } from "@/components/exercises/ExerciseCatalog";

export const metadata: Metadata = {
  title: "Exercises | LearnIT",
  description: "Practice programming concepts with LearnIT exercises.",
};

export default function ExercisesPage() {
  return (
    <DashboardShell>
      <ExerciseCatalog />
    </DashboardShell>
  );
}
