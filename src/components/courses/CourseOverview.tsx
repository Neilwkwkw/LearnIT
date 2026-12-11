import Link from "next/link";
import type { CourseLearningRecord } from "@/types";
import { flattenCourseLessons } from "@/lib/course-learning";

export function CourseOverview({ course }: { course: CourseLearningRecord }) {
  const orderedLessons = flattenCourseLessons(course);
  const firstAvailableLesson = orderedLessons.find(
    ({ lesson }) => lesson.availability === "available",
  );
  const canStart =
    course.availability === "trial" || course.availability === "paid";

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/courses" className="hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
              Courses
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-700" aria-current="page">
            {course.title}
          </li>
        </ol>
      </nav>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
            {course.category === "web-development"
              ? "Web Development"
              : course.category === "programming"
                ? "Programming Fundamentals"
                : course.category === "database"
                  ? "Database Management"
                  : "Development Tools"}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            {course.description}
          </p>

          <section className="mt-8" aria-labelledby="course-introduction-heading">
            <h2 id="course-introduction-heading" className="text-2xl font-bold text-slate-950">
              Course introduction
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              {course.introduction}
            </p>
          </section>

          <section className="mt-8" aria-labelledby="course-objectives-heading">
            <h2 id="course-objectives-heading" className="text-2xl font-bold text-slate-950">
              Learning objectives
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.objectives.map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-6 text-slate-700">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9" aria-labelledby="course-curriculum-heading">
            <h2 id="course-curriculum-heading" className="text-2xl font-bold text-slate-950">
              Course curriculum
            </h2>
            <div className="mt-4 space-y-3">
              {[...course.modules]
                .sort((a, b) => a.order - b.order)
                .map((module, index) => (
                  <details
                    key={module.id}
                    open={index === 0}
                    className="rounded-lg border border-slate-200 bg-white"
                  >
                    <summary className="cursor-pointer list-none px-5 py-4 text-base font-bold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700">
                      <span className="mr-2 text-sm text-blue-700">
                        Module {module.order}
                      </span>
                      {module.title}
                    </summary>
                    <div className="border-t border-slate-100 px-5 py-4">
                      <p className="text-sm leading-6 text-slate-600">{module.description}</p>
                      <ol className="mt-4 space-y-2">
                        {[...module.lessons]
                          .sort((a, b) => a.order - b.order)
                          .map((lesson) => (
                            <li key={lesson.id}>
                              {canStart && lesson.availability === "available" ? (
                                <Link
                                  href={`/courses/${course.slug}/learn/${lesson.slug}`}
                                  className="flex min-h-11 items-center justify-between rounded-md border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                                >
                                  <span>{lesson.title}</span>
                                  <span className="text-xs text-slate-500">Available</span>
                                </Link>
                              ) : (
                                <div className="flex min-h-11 items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-500">
                                  <span>{lesson.title}</span>
                                  <span className="text-xs">
                                    {course.availability === "locked"
                                      ? "Locked"
                                      : course.availability === "coming-soon"
                                        ? "Coming Soon"
                                        : "Unavailable"}
                                  </span>
                                </div>
                              )}
                            </li>
                          ))}
                      </ol>
                    </div>
                  </details>
                ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_-26px_rgba(23,63,44,.38)] lg:sticky lg:top-24">
          <p className="text-sm text-slate-500">Course details</p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-slate-500">Difficulty</dt>
              <dd className="mt-1 font-bold capitalize text-slate-950">{course.difficulty}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Estimated duration</dt>
              <dd className="mt-1 font-bold text-slate-950">{course.estimatedDuration}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Lesson count</dt>
              <dd className="mt-1 font-bold text-slate-950">
                {course.availability === "trial" || course.availability === "paid"
                  ? `${orderedLessons.length} available prototype lessons`
                  : course.availability === "locked"
                    ? `${orderedLessons.length} prototype curriculum entries — currently locked`
                    : `${orderedLessons.length} prototype curriculum entries — coming soon`}
              </dd>
            </div>
          </dl>
          {canStart && firstAvailableLesson ? (
            <Link
              href={`/courses/${course.slug}/learn/${firstAvailableLesson.lesson.slug}`}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Start Learning
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="mt-6 min-h-12 w-full rounded-md bg-slate-200 px-4 py-3 text-sm font-bold text-slate-600"
            >
              {course.availability === "coming-soon" ? "Coming Soon" : "Access Restricted"}
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
