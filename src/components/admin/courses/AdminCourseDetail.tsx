"use client";

import Link from "next/link";
import { useState } from "react";
import { notFound } from "next/navigation";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { flattenCourseLessons } from "@/lib/course-learning";
import type { CourseLesson } from "@/types";
import { createAdminId } from "@/lib/admin-ids";

export function AdminCourseDetail({ courseSlug }: { courseSlug: string }) {
  const {
    courses,
    learningCourses,
    updateCourse,
    addLesson,
    reorderLessons,
    addActivity,
  } =
    useAdminState();
  const [addingModuleId, setAddingModuleId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState("");
  const course = courses.find((item) => item.slug === courseSlug);
  const learning = learningCourses.find((item) => item.slug === courseSlug);
  if (!course || !learning) notFound();

  const lessonCount = flattenCourseLessons(learning).length;

  const addLessonToModule = (moduleId: string) => {
    if (!lessonTitle.trim()) return;
    const slugBase = lessonTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const targetModule = learning.modules.find((item) => item.id === moduleId);
    if (!targetModule) return;
    const lessonSuffix = createAdminId("entry");
    const lesson: CourseLesson = {
      id: createAdminId(`lesson-${moduleId}`),
      slug: `${courseSlug}-${slugBase || "lesson"}-${lessonSuffix.slice(-8)}`,
      title: lessonTitle.trim(),
      description: "Temporary demonstration lesson.",
      order: targetModule.lessons.length + 1,
      availability: "available",
      sections: [],
    };
    addLesson(courseSlug, moduleId, lesson);
    addActivity({
      id: createAdminId("activity-lesson-add"),
      type: "lesson",
      administrator: "Admin",
      action: "Added lesson",
      target: lesson.title,
      date: new Date().toISOString(),
      details: `Temporary lesson added to ${targetModule.title}.`,
    });
    setLessonTitle("");
    setAddingModuleId(null);
  };

  const togglePublication = () => {
    const next =
      course.publicationState === "published" ? "draft" : "published";
    updateCourse(courseSlug, {
      publicationState: next,
      updatedAt: "2026-12-11",
    });
    addActivity({
      id: createAdminId("activity-course-state"),
      type: "course",
      administrator: "Admin",
      action: "Changed draft/published state",
      target: course.title,
      date: new Date().toISOString(),
      details: `Demonstration publication state changed to ${next}.`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title={course.title}
        description="Demonstration course details, publication state, and associated curriculum."
        action={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={togglePublication}
              className="min-h-11 rounded-md border border-green-700 px-4 py-2 text-sm font-bold text-green-800"
            >
              {course.publicationState === "published"
                ? "Move to Draft"
                : "Publish Demo"}
            </button>
            <Link
              href={`/admin/courses/${course.slug}/edit`}
              className="min-h-11 rounded-md bg-green-700 px-4 py-2 text-sm font-bold text-white"
            >
              Edit Course
            </Link>
          </div>
        }
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_280px]">
        <section
          className="rounded-xl border border-slate-200 bg-white p-5"
          aria-labelledby="course-summary-heading"
        >
          <h2 id="course-summary-heading" className="text-xl font-bold">
            Course Information
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">Description</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-800">
                {course.description}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Language</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {course.language}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Difficulty</dt>
              <dd className="mt-1 font-semibold capitalize text-slate-900">
                {course.difficulty}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Lesson count</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {lessonCount}
              </dd>
            </div>
          </dl>
        </section>
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-950">Status</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <AdminStatusBadge
              label={course.availability}
              tone={
                course.availability === "trial" ||
                course.availability === "paid"
                  ? "green"
                  : "slate"
              }
            />
            <AdminStatusBadge
              label={course.publicationState}
              tone={course.publicationState === "published" ? "green" : "amber"}
            />
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Last updated {course.updatedAt}
          </p>
        </aside>
      </div>

      <section className="mt-8" aria-labelledby="course-modules-heading">
        <h2 id="course-modules-heading" className="text-xl font-bold">
          Associated Modules and Lessons
        </h2>
        <div className="mt-4 space-y-4">
          {[...learning.modules]
            .sort((left, right) => left.order - right.order)
            .map((module) => (
              <article
                key={module.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Module {module.order}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-950">
                  {module.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setAddingModuleId((current) =>
                        current === module.id ? null : module.id,
                      )
                    }
                    className="min-h-11 rounded-md border border-green-700 px-3 py-2 text-sm font-semibold text-green-800"
                  >
                    Add Lesson
                  </button>
                </div>
                {addingModuleId === module.id ? (
                  <div className="mt-3 flex flex-col gap-3 rounded-lg border border-green-200 bg-green-50 p-3 sm:flex-row">
                    <label htmlFor={`lesson-title-${module.id}`} className="sr-only">
                      New lesson title
                    </label>
                    <input
                      id={`lesson-title-${module.id}`}
                      value={lessonTitle}
                      onChange={(event) => setLessonTitle(event.target.value)}
                      placeholder="New lesson title"
                      className="min-h-11 min-w-0 flex-1 rounded-md border border-slate-300 px-3"
                    />
                    <button
                      type="button"
                      onClick={() => addLessonToModule(module.id)}
                      className="min-h-11 rounded-md bg-green-700 px-4 text-sm font-bold text-white"
                    >
                      Add
                    </button>
                  </div>
                ) : null}
                <ol className="mt-4 space-y-2">
                  {[...module.lessons]
                    .sort((left, right) => left.order - right.order)
                    .map((lesson, lessonIndex) => (
                      <li
                        key={lesson.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 px-4 py-3"
                      >
                        <div>
                          <p className="font-semibold text-slate-900">
                            {lesson.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {lesson.availability}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={lessonIndex === 0}
                            onClick={() => {
                              const slugs = [...module.lessons]
                                .sort((left, right) => left.order - right.order)
                                .map((item) => item.slug);
                              [slugs[lessonIndex - 1], slugs[lessonIndex]] = [
                                slugs[lessonIndex],
                                slugs[lessonIndex - 1],
                              ];
                              reorderLessons(courseSlug, module.id, slugs);
                            }}
                            className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-50"
                          >
                            Up
                          </button>
                          <button
                            type="button"
                            disabled={lessonIndex === module.lessons.length - 1}
                            onClick={() => {
                              const slugs = [...module.lessons]
                                .sort((left, right) => left.order - right.order)
                                .map((item) => item.slug);
                              [slugs[lessonIndex], slugs[lessonIndex + 1]] = [
                                slugs[lessonIndex + 1],
                                slugs[lessonIndex],
                              ];
                              reorderLessons(courseSlug, module.id, slugs);
                            }}
                            className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-50"
                          >
                            Down
                          </button>
                          <Link
                            href={`/admin/lessons/${lesson.slug}/edit`}
                            className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800"
                          >
                            Edit
                          </Link>
                        </div>
                      </li>
                    ))}
                </ol>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
}
