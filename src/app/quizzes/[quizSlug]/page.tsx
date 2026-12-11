import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { QuizWorkspace } from "@/components/quizzes/QuizWorkspace";
import { quizMock } from "@/data/quiz-mock";

export const instant = false;

export function generateStaticParams() {
  return quizMock.map((quiz) => ({ quizSlug: quiz.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ quizSlug: string }>;
}): Promise<Metadata> {
  const { quizSlug } = await params;
  const quiz = quizMock.find((item) => item.slug === quizSlug);
  return { title: quiz ? `${quiz.title} | LearnIT` : "Quiz Not Found | LearnIT" };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ quizSlug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-5 py-10"><div className="h-8 w-64 max-w-full animate-pulse rounded bg-slate-200" /></div>}>
      <QuizPageContent params={params} />
    </Suspense>
  );
}

async function QuizPageContent({
  params,
}: {
  params: Promise<{ quizSlug: string }>;
}) {
  const { quizSlug } = await params;
  const quiz = quizMock.find((item) => item.slug === quizSlug);
  if (!quiz) notFound();

  return (
    <DashboardShell>
      <QuizWorkspace quiz={quiz} />
    </DashboardShell>
  );
}
