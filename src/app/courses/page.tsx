import type { Metadata } from "next";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { getPublishedCourseCatalog } from "@/lib/course-catalog";

export const metadata: Metadata = {
  title: "Explore Courses | LearnIT",
  description:
    "Browse published programming courses and catalog details in LearnIT.",
};

export default async function CoursesPage() {
  const result = await getPublishedCourseCatalog();
  return (
    <CourseCatalog
      courses={result.courses ?? []}
      error={result.error}
    />
  );
}
