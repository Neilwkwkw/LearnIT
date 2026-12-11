import type { CourseLearningRecord, CourseLesson } from "@/types";

export function findCourseLearning(
  courses: CourseLearningRecord[],
  slug: string,
) {
  return courses.find((course) => course.slug === slug);
}

export function flattenCourseLessons(course: CourseLearningRecord) {
  return [...course.modules]
    .sort((a, b) => a.order - b.order)
    .flatMap((module) =>
      [...module.lessons]
        .sort((a, b) => a.order - b.order)
        .map((lesson) => ({ module, lesson })),
    );
}

export function findLessonNavigation(
  course: CourseLearningRecord,
  lessonSlug: string,
) {
  const ordered = flattenCourseLessons(course);
  const index = ordered.findIndex(({ lesson }) => lesson.slug === lessonSlug);
  if (index < 0) return null;

  return {
    current: ordered[index],
    previous: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}

export function findLessonBySlug(
  course: CourseLearningRecord,
  lessonSlug: string,
) {
  const ordered = flattenCourseLessons(course);
  return ordered.find(({ lesson }) => lesson.slug === lessonSlug) ?? null;
}

export function lessonRoute(courseSlug: string, lesson: CourseLesson) {
  return `/courses/${courseSlug}/learn/${lesson.slug}`;
}
