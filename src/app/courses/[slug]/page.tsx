import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CourseOverview } from "@/components/courses/CourseOverview";
import { courseLearningMock } from "@/data/course-learning-mock";
import { findCourseLearning } from "@/lib/course-learning";

export const instant = false;

export function generateStaticParams() {
  return courseLearningMock.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = findCourseLearning(courseLearningMock, slug);
  if (!course) return { title: "Course Not Found | LearnIT" };
  return {
    title: `${course.title} | LearnIT`,
    description: course.description,
  };
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
          <div className="mt-5 h-10 w-72 animate-pulse rounded bg-slate-200" />
        </div>
      }
    >
      <CourseOverviewContent params={params} />
    </Suspense>
  );
}

async function CourseOverviewContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = findCourseLearning(courseLearningMock, slug);
  if (!course) notFound();

  return <CourseOverview course={course} />;
}
