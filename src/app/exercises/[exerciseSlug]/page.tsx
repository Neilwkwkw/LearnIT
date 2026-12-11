import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ExerciseDetail } from "@/components/exercises/ExerciseDetail";
import { exerciseMock } from "@/data/exercise-mock";

export const instant = false;

export function generateStaticParams() {
  return exerciseMock.map((exercise) => ({ exerciseSlug: exercise.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exerciseSlug: string }>;
}): Promise<Metadata> {
  const { exerciseSlug } = await params;
  const exercise = exerciseMock.find((item) => item.slug === exerciseSlug);
  return {
    title: exercise ? `${exercise.title} | LearnIT` : "Exercise Not Found | LearnIT",
  };
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ exerciseSlug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-5 py-10"><div className="h-8 w-64 max-w-full animate-pulse rounded bg-slate-200" /></div>}>
      <ExerciseDetailContent params={params} />
    </Suspense>
  );
}

async function ExerciseDetailContent({
  params,
}: {
  params: Promise<{ exerciseSlug: string }>;
}) {
  const { exerciseSlug } = await params;
  const exercise = exerciseMock.find((item) => item.slug === exerciseSlug);
  if (!exercise) notFound();

  return (
    <DashboardShell>
      <ExerciseDetail exercise={exercise} />
    </DashboardShell>
  );
}
