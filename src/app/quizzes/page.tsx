import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { QuizCatalog } from "@/components/quizzes/QuizCatalog";

export const metadata: Metadata = {
  title: "Quizzes | LearnIT",
  description: "Review programming concepts with LearnIT quizzes.",
};

export default function QuizzesPage() {
  return (
    <DashboardShell>
      <QuizCatalog />
    </DashboardShell>
  );
}
