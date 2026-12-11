"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog";
import type { AdminCourse } from "@/types/admin";
import { createAdminId } from "@/lib/admin-ids";

export function AdminCourseList() {
  const { courses, learningCourses, addCourse, deleteCourse, addActivity } =
    useAdminState();
  const [query, setQuery] = useState("");
  const [availability, setAvailability] = useState("all");
  const [adding, setAdding] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminCourse | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return courses.filter(
      (course) =>
        (!normalized ||
          course.title.toLowerCase().includes(normalized) ||
          course.language.toLowerCase().includes(normalized)) &&
        (availability === "all" ||
          course.availability === availability),
    );
  }, [courses, query, availability]);

  const submitAdd = (event: FormEvent) => {
    event.preventDefault();
    const normalizedSlug =
      slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!title.trim() || !normalizedSlug) {
      setError("Course title and slug are required.");
      return;
    }
    if (courses.some((course) => course.slug === normalizedSlug)) {
      setError("Course slug already exists.");
      return;
    }
    const newCourse: AdminCourse = {
      id: createAdminId(`course-${normalizedSlug}`),
      slug: normalizedSlug,
      title: title.trim(),
      description: "Temporary demonstration course created in Admin.",
      category: "programming",
      language: "Custom",
      difficulty: "beginner",
      lessonCount: 0,
      estimatedHours: null,
      availability: "trial",
      createdAt: "2026-12-11",
      recommendedOrder: courses.length + 1,
      publicationState: "draft",
      updatedAt: "2026-12-11",
    };
    addCourse(newCourse);
    addActivity({
      id: createAdminId("activity-course-add"),
      type: "course",
      administrator: "Admin",
      action: "Added course",
      target: newCourse.title,
      date: new Date().toISOString(),
      details: "Demonstration course added to temporary Admin state.",
    });
    setAdding(false);
    setTitle("");
    setSlug("");
    setError("");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Courses"
        description="Review, preview, add, edit, and organize demonstration courses."
        action={
          <button
            type="button"
            onClick={() => setAdding((value) => !value)}
            className="min-h-11 rounded-md bg-green-700 px-4 py-2 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            {adding ? "Close" : "Add Course"}
          </button>
        }
      />
      <p className="mt-4 text-sm leading-6 text-slate-600">
        Prototype demo — Changes remain temporary until a full refresh.
      </p>

      {adding ? (
        <form
          onSubmit={submitAdd}
          className="mt-5 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_1fr_auto]"
        >
          <div>
            <label htmlFor="new-course-title" className="text-sm font-semibold text-slate-900">
              Course title
            </label>
            <input
              id="new-course-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
            />
          </div>
          <div>
            <label htmlFor="new-course-slug" className="text-sm font-semibold text-slate-900">
              Course slug
            </label>
            <input
              id="new-course-slug"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
            />
          </div>
          <button
            type="submit"
            className="mt-auto min-h-11 rounded-md border border-green-700 bg-green-700 px-4 text-sm font-bold text-white"
          >
            Create Draft
          </button>
          {error ? (
            <p role="alert" className="text-sm font-semibold text-red-700 md:col-span-3">
              {error}
            </p>
          ) : null}
        </form>
      ) : null}

      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_220px]">
        <div>
          <label htmlFor="course-search" className="text-sm font-semibold text-slate-900">
            Search courses
          </label>
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title or language"
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          />
        </div>
        <div>
          <label htmlFor="course-availability" className="text-sm font-semibold text-slate-900">
            Availability
          </label>
          <select
            id="course-availability"
            value={availability}
            onChange={(event) => setAvailability(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          >
            <option value="all">All availability</option>
            <option value="trial">Trial</option>
            <option value="paid">Paid</option>
            <option value="locked">Locked</option>
            <option value="coming-soon">Coming Soon</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((course) => {
          const learning = learningCourses.find(
            (item) => item.slug === course.slug,
          );
          return (
            <article
              key={course.id}
              className="flex min-h-64 flex-col rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-wrap gap-2">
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
              <h2 className="mt-4 text-xl font-bold text-slate-950">
                {course.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                {course.description}
              </p>
              <p className="mt-4 text-sm text-slate-500">
                {learning?.modules.reduce(
                  (total, module) => total + module.lessons.length,
                  0,
                ) ??
                  course.lessonCount ??
                  0}{" "}
                lessons
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <Link
                  href={`/admin/courses/${course.slug}`}
                  className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800"
                >
                  Preview
                </Link>
                <Link
                  href={`/admin/courses/${course.slug}/edit`}
                  className="min-h-11 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(course)}
                  className="min-h-11 rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
          No courses match these filters.
        </div>
      ) : null}

      <AdminConfirmDialog
        open={deleteTarget !== null}
        title="Delete course?"
        description="This removes the demonstration course and associated temporary learning record for this session."
        confirmLabel="Delete Course"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteCourse(deleteTarget.slug);
          addActivity({
            id: createAdminId("activity-course-delete"),
            type: "course",
            administrator: "Admin",
            action: "Deleted course",
            target: deleteTarget.title,
            date: new Date().toISOString(),
            details: "Demonstration course removed temporarily.",
          });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
