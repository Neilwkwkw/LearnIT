import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { QuizResultsClient } from "@/components/quizzes/QuizResultsClient";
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
  return { title: quiz ? `${quiz.title} Results | LearnIT` : "Quiz Results | LearnIT" };
}

export default async function QuizResultsPage({
  params,
  searchParams,
}: {
  params: Promise<{ quizSlug: string }>;
  searchParams: Promise<{ attempt?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-5 py-10"><div className="h-8 w-64 max-w-full animate-pulse rounded bg-slate-200" /></div>}>
      <QuizResultsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function QuizResultsContent({
  params,
  searchParams,
}: {
  params: Promise<{ quizSlug: string }>;
  searchParams: Promise<{ attempt?: string | string[] }>;
}) {
  const { quizSlug } = await params;
  const { attempt } = await searchParams;
  const quiz = quizMock.find((item) => item.slug === quizSlug);
  if (!quiz) notFound();
  const attemptId = Array.isArray(attempt) ? attempt[0] : attempt ?? null;

  return (
    <DashboardShell>
      <QuizResultsClient quiz={quiz} attemptId={attemptId} />
    </DashboardShell>
  );
}
