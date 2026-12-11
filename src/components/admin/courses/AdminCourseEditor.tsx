"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { notFound } from "next/navigation";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import type { CourseAvailability, CourseDifficulty } from "@/types";
import { createAdminId } from "@/lib/admin-ids";

export function AdminCourseEditor({ courseSlug }: { courseSlug: string }) {
  const { courses, updateCourse, updateLearningCourse, addActivity } =
    useAdminState();
  const course = courses.find((item) => item.slug === courseSlug);
  const [title, setTitle] = useState(course?.title ?? "");
  const [description, setDescription] = useState(course?.description ?? "");
  const [language, setLanguage] = useState(course?.language ?? "");
  const [difficulty, setDifficulty] = useState<CourseDifficulty>(
    course?.difficulty ?? "beginner",
  );
  const [availability, setAvailability] = useState<CourseAvailability>(
    course?.availability ?? "trial",
  );
  const [publicationState, setPublicationState] = useState(
    course?.publicationState ?? "draft",
  );
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  if (!course) notFound();

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !description.trim() || !language.trim()) {
      setError("Title, description, and language are required.");
      setFeedback("");
      return;
    }
    updateCourse(courseSlug, {
      title: title.trim(),
      description: description.trim(),
      language: language.trim(),
      difficulty,
      availability,
      publicationState,
      updatedAt: "2026-12-11",
    });
    updateLearningCourse(courseSlug, (learning) => ({
      ...learning,
      title: title.trim(),
      description: description.trim(),
      difficulty,
      availability,
    }));
    addActivity({
      id: createAdminId("activity-course-edit"),
      type: "course",
      administrator: "Admin",
      action: "Edited course",
      target: title.trim(),
      date: new Date().toISOString(),
      details: "Demonstration course editor changes.",
    });
    setError("");
    setFeedback(
      "Course changes saved for this preview. Changes will reset after refresh.",
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Edit Course"
        description="Temporary demonstration course editor."
        action={
          <Link
            href={`/admin/courses/${course.slug}`}
            className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800"
          >
            Course overview
          </Link>
        }
      />
      {feedback ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900"
        >
          {feedback}
        </p>
      ) : null}
      <form
        onSubmit={save}
        className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="course-title" className="text-sm font-semibold text-slate-900">
              Course title
            </label>
            <input
              id="course-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            />
          </div>
          <div>
            <label htmlFor="course-language" className="text-sm font-semibold text-slate-900">
              Language
            </label>
            <input
              id="course-language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="course-description" className="text-sm font-semibold text-slate-900">
              Description
            </label>
            <textarea
              id="course-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3"
            />
          </div>
          <div>
            <label htmlFor="course-difficulty" className="text-sm font-semibold text-slate-900">
              Difficulty
            </label>
            <select
              id="course-difficulty"
              value={difficulty}
              onChange={(event) =>
                setDifficulty(event.target.value as CourseDifficulty)
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label htmlFor="course-availability" className="text-sm font-semibold text-slate-900">
              Student availability
            </label>
            <select
              id="course-availability"
              value={availability}
              onChange={(event) =>
                setAvailability(event.target.value as CourseAvailability)
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            >
              <option value="trial">Trial</option>
              <option value="paid">Paid</option>
              <option value="locked">Locked</option>
              <option value="coming-soon">Coming Soon</option>
            </select>
          </div>
          <div>
            <label htmlFor="course-publication" className="text-sm font-semibold text-slate-900">
              Draft / published
            </label>
            <select
              id="course-publication"
              value={publicationState}
              onChange={(event) =>
                setPublicationState(
                  event.target.value as "draft" | "published",
                )
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>
        {error ? (
          <p role="alert" className="mt-5 text-sm font-semibold text-red-700">
            {error}
          </p>
        ) : null}
        <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">
          <button
            type="submit"
            className="min-h-11 rounded-md bg-green-700 px-5 py-3 text-sm font-bold text-white"
          >
            Save Course
          </button>
          <Link
            href={`/admin/courses/${course.slug}`}
            className="min-h-11 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
