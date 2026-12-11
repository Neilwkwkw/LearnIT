"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";

export function AdminLessonList() {
  const { learningCourses } = useAdminState();
  const [query, setQuery] = useState("");
  const [courseSlug, setCourseSlug] = useState("all");

  const rows = useMemo(
    () =>
      learningCourses.flatMap((course) =>
        course.modules.flatMap((module) =>
          module.lessons.map((lesson) => ({
            course,
            module,
            lesson,
          })),
        ),
      ),
    [learningCourses],
  );
  const filtered = rows.filter(
    (row) =>
      (courseSlug === "all" || row.course.slug === courseSlug) &&
      (!query.trim() ||
        row.lesson.title
          .toLowerCase()
          .includes(query.trim().toLowerCase())),
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Lessons"
        description="Manage all demonstration lessons across courses and modules."
      />
      <p className="mt-4 text-sm text-slate-600">
        Temporary Admin changes remain available until refresh.
      </p>
      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
        <div>
          <label htmlFor="lesson-search" className="text-sm font-semibold text-slate-900">
            Search lessons
          </label>
          <input
            id="lesson-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Lesson title"
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          />
        </div>
        <div>
          <label htmlFor="lesson-course" className="text-sm font-semibold text-slate-900">
            Course
          </label>
          <select
            id="lesson-course"
            value={courseSlug}
            onChange={(event) => setCourseSlug(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          >
            <option value="all">All courses</option>
            {learningCourses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(({ course, module, lesson }) => (
          <article
            key={lesson.id}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex flex-wrap gap-2">
              <AdminStatusBadge label={`M${module.order}`} />
              <AdminStatusBadge
                label={lesson.availability}
                tone={lesson.availability === "available" ? "green" : "slate"}
              />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-green-700">
              {course.title}
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-950">
              {lesson.title}
            </h2>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
              {lesson.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href={`/courses/${course.slug}/learn/${lesson.slug}`}
                className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                Preview
              </Link>
              <Link
                href={`/admin/lessons/${lesson.slug}/edit`}
                className="min-h-11 rounded-md border border-green-700 px-3 py-2 text-sm font-semibold text-green-800"
              >
                Edit
              </Link>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
          No lessons match these filters.
        </div>
      ) : null}
    </div>
  );
}
