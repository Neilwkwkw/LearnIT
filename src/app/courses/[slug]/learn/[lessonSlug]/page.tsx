import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LearningInterface } from "@/components/courses/LearningInterface";
import { courseLearningMock } from "@/data/course-learning-mock";
import {
  findCourseLearning,
  findLessonBySlug,
  flattenCourseLessons,
} from "@/lib/course-learning";

export const instant = false;

export function generateStaticParams() {
  return courseLearningMock.flatMap((course) =>
    flattenCourseLessons(course).map(({ lesson }) => ({
      slug: course.slug,
      lessonSlug: lesson.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { slug, lessonSlug } = await params;
  const course = findCourseLearning(courseLearningMock, slug);
  if (!course) return { title: "Lesson Not Found | LearnIT" };
  const lessonMatch = findLessonBySlug(course, lessonSlug);
  if (!lessonMatch) return { title: "Lesson Not Found | LearnIT" };
  return {
    title: `${lessonMatch.lesson.title} | ${course.title} | LearnIT`,
    description: lessonMatch.lesson.description,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-5 py-10">
          <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
          <div className="mt-5 h-10 w-96 max-w-full animate-pulse rounded bg-slate-200" />
          <div className="mt-8 h-64 animate-pulse rounded-lg bg-slate-100" />
        </div>
      }
    >
      <LessonPageContent params={params} />
    </Suspense>
  );
}

async function LessonPageContent({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}) {
  const { slug, lessonSlug } = await params;
  const course = findCourseLearning(courseLearningMock, slug);
  if (!course) notFound();

  const lessonMatch = findLessonBySlug(course, lessonSlug);
  if (!lessonMatch) notFound();

  return (
    <LearningInterface
      course={course}
      lessonSlug={lessonMatch.lesson.slug}
    />
  );
}
