import Link from "next/link";
import type { CourseLearningRecord } from "@/types";
import { findLessonNavigation, lessonRoute } from "@/lib/course-learning";
import { LessonContent } from "@/components/courses/LessonContent";

export function LearningInterface({
  course,
  lessonSlug,
}: {
  course: CourseLearningRecord;
  lessonSlug: string;
}) {
  const navigation = findLessonNavigation(course, lessonSlug);
  if (!navigation) return null;

  const { current, previous, next } = navigation;
  const activeModule = current.module;
  const lesson = current.lesson;
  const courseUnavailable =
    course.availability === "locked" || course.availability === "coming-soon";
  const lessonUnavailable =
    courseUnavailable || lesson.availability !== "available";

  const curriculum = (
    <nav aria-label="Course curriculum">
      {[...course.modules]
        .sort((a, b) => a.order - b.order)
        .map((item) => (
          <details
            key={item.id}
            open={item.id === activeModule.id}
            className="border-b border-slate-200 py-2"
          >
            <summary className="cursor-pointer list-none px-3 py-3 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700">
              <span className="mr-2 text-xs text-blue-700">M{item.order}</span>
              {item.title}
            </summary>
            <ol className="mt-1 space-y-1 pb-2">
              {[...item.lessons]
                .sort((a, b) => a.order - b.order)
                .map((itemLesson) => {
                  const active = itemLesson.slug === lesson.slug;
                  const unavailable =
                    courseUnavailable || itemLesson.availability !== "available";
                  return (
                    <li key={itemLesson.id}>
                      {unavailable ? (
                        <div
                          className={`block rounded-md px-3 py-2 text-sm ${
                            active
                              ? "bg-slate-100 font-bold text-slate-500"
                              : "text-slate-500"
                          }`}
                        >
                          {itemLesson.title}
                        </div>
                      ) : (
                        <Link
                          href={lessonRoute(course.slug, itemLesson)}
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-md px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                            active
                              ? "bg-blue-50 font-bold text-blue-800"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {itemLesson.title}
                        </Link>
                      )}
                    </li>
                  );
                })}
            </ol>
          </details>
        ))}
    </nav>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <details className="border-b border-slate-200 bg-white px-5 py-3 lg:hidden">
        <summary className="cursor-pointer min-h-11 text-sm font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
          Course curriculum
        </summary>
        <div className="pb-3">{curriculum}</div>
      </details>

      <div className="grid xl:grid-cols-[250px_minmax(0,760px)_180px] xl:justify-center">
        <aside className="hidden border-r border-slate-200 bg-[#fbfcfa] px-3 py-6 xl:block">
          <Link
            href={`/courses/${course.slug}`}
            className="block px-3 text-xs font-bold uppercase tracking-wider text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            {course.title}
          </Link>
          <div className="mt-4">{curriculum}</div>
        </aside>

        <article className="min-w-0 px-5 py-8 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/courses" className="hover:text-blue-700">
                  Courses
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/courses/${course.slug}`}
                  className="hover:text-blue-700"
                >
                  {course.title}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-slate-700" aria-current="page">
                {lesson.title}
              </li>
            </ol>
          </nav>

          <header className="mt-7">
            <p className="text-sm font-bold text-blue-700">
              Module {activeModule.order} · Lesson {lesson.order}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              {lesson.description}
            </p>
          </header>

          {lessonUnavailable ? (
            <div
              className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-6"
              role="status"
            >
              <h2 className="text-xl font-bold text-amber-950">
                Lesson unavailable
              </h2>
              <p className="mt-2 leading-7 text-amber-900">
                {course.availability === "coming-soon"
                  ? "This course is coming soon. Lesson content will be available in a later phase."
                  : course.availability === "locked"
                    ? "This lesson is access restricted in the current prototype. No real access state is being verified."
                    : "This lesson is marked unavailable in the prototype data."}
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {lesson.sections.map((section) => (
                <LessonContent key={section.id} section={section} />
              ))}
            </div>
          )}

          <nav
            className="mt-10 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2"
            aria-label="Lesson navigation"
          >
            {previous &&
            (!courseUnavailable &&
              previous.lesson.availability === "available") ? (
              <Link
                href={lessonRoute(course.slug, previous.lesson)}
                className="min-h-16 rounded-lg border border-slate-300 px-4 py-3 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Previous
                </span>
                <span className="mt-1 block font-semibold text-slate-900">
                  {previous.lesson.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next &&
            (!courseUnavailable &&
              next.lesson.availability === "available") ? (
              <Link
                href={lessonRoute(course.slug, next.lesson)}
                className="min-h-16 rounded-lg border border-slate-300 px-4 py-3 text-right hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Next
                </span>
                <span className="mt-1 block font-semibold text-slate-900">
                  {next.lesson.title}
                </span>
              </Link>
            ) : null}
          </nav>

          <Link
            href={`/courses/${course.slug}`}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            Return to Course
          </Link>
        </article>

        <aside className="hidden border-l border-slate-200 bg-white px-4 py-8 2xl:block">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            On this lesson
          </p>
          <nav className="mt-3 space-y-2" aria-label="Lesson section navigation">
            {!lessonUnavailable &&
              lesson.sections
                .filter((section) => "title" in section && Boolean(section.title))
                .map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded px-2 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  >
                    {section.title}
                  </a>
                ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
