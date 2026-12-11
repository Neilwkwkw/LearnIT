"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import type {
  LessonAvailability,
  LessonSection,
} from "@/types";
import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog";
import { createAdminId } from "@/lib/admin-ids";

export function AdminLessonEditor({ lessonSlug }: { lessonSlug: string }) {
  const router = useRouter();
  const { learningCourses, updateLesson, deleteLesson, addActivity } =
    useAdminState();
  const match = learningCourses
    .flatMap((course) =>
      course.modules.flatMap((module) =>
        module.lessons.map((lesson) => ({ course, module, lesson })),
      ),
    )
    .find((item) => item.lesson.slug === lessonSlug);

  const [title, setTitle] = useState(match?.lesson.title ?? "");
  const [description, setDescription] = useState(match?.lesson.description ?? "");
  const [availability, setAvailability] = useState<LessonAvailability>(
    match?.lesson.availability ?? "available",
  );
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [sections, setSections] = useState<LessonSection[]>(
    match?.lesson.sections.map((section) => ({ ...section })) ?? [],
  );
  const deleteButtonRef = useRef<HTMLButtonElement>(null);
  const previewDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const dialog = previewDialogRef.current;
    if (dialog && !dialog.open) {
      window.requestAnimationFrame(() => {
        if (previewDialogRef.current && !previewDialogRef.current.open) {
          previewDialogRef.current.showModal();
        }
      });
    }
  }, [previewOpen]);

  if (!match) notFound();

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      setFeedback("");
      return;
    }
    const invalidSection = sections.find((section) => {
      if (section.type === "code") {
        return (
          !section.language.trim() ||
          !section.code.trim()
        );
      }
      return !section.content.trim();
    });
    if (invalidSection) {
      setError(
        `${invalidSection.type} sections require their content fields.`,
      );
      setFeedback("");
      return;
    }
    updateLesson(match.course.slug, lessonSlug, {
      title: title.trim(),
      description: description.trim(),
      availability,
      sections,
    });
    addActivity({
      id: createAdminId("activity-lesson-edit"),
      type: "lesson",
      administrator: "Admin",
      action: "Edited lesson",
      target: title.trim(),
      date: new Date().toISOString(),
      details: "Demonstration lesson metadata updated.",
    });
    setError("");
    setFeedback(
      "Lesson changes saved for this preview. Changes reset after refresh.",
    );
  };

  const remove = () => {
    deleteLesson(match.course.slug, lessonSlug);
    addActivity({
      id: createAdminId("activity-lesson-delete"),
      type: "lesson",
      administrator: "Admin",
      action: "Deleted lesson",
      target: match.lesson.title,
      date: new Date().toISOString(),
      details: "Demonstration lesson removed temporarily.",
    });
  };

  const updateSection = (
    id: string,
    updates: Partial<LessonSection>,
  ) => {
    setSections((current) =>
      current.map((section) =>
        section.id === id
          ? ({ ...section, ...updates } as LessonSection)
          : section,
      ),
    );
  };

  const addSection = (type: LessonSection["type"]) => {
    const id = createAdminId(`lesson-section-${type}`);
    if (type === "code") {
      setSections((current) => [
        ...current,
        {
          type: "code",
          id,
          title: "Code example",
          language: "javascript",
          code: "// Example",
          explanation: "Explain the code example.",
        },
      ]);
    } else if (type === "example") {
      setSections((current) => [
        ...current,
        {
          type: "example",
          id,
          title: "Example",
          content: "Add example content.",
        },
      ]);
    } else {
      setSections((current) => [
        ...current,
        {
          type,
          id,
          title: type === "text" ? "Section" : type === "note" ? "Remember" : "Study tip",
          content: "Add section content.",
        } as LessonSection,
      ]);
    }
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    setSections((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Edit Lesson"
        description={`${match.course.title} · ${match.module.title}`}
        action={
          <Link
            href="/admin/lessons"
            className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800"
          >
            Back to Lessons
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
          <div className="sm:col-span-2">
            <label htmlFor="lesson-title" className="text-sm font-semibold text-slate-900">
              Lesson title
            </label>
            <input
              id="lesson-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="lesson-description" className="text-sm font-semibold text-slate-900">
              Description
            </label>
            <textarea
              id="lesson-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={5}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3"
            />
          </div>
          <div>
            <label htmlFor="lesson-availability" className="text-sm font-semibold text-slate-900">
              Availability
            </label>
            <select
              id="lesson-availability"
              value={availability}
              onChange={(event) =>
                setAvailability(event.target.value as LessonAvailability)
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
            >
              <option value="available">Available</option>
              <option value="coming-soon">Coming Soon</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        <section className="mt-6" aria-labelledby="lesson-sections-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                Lesson content
              </p>
              <h2 id="lesson-sections-heading" className="mt-1 font-bold text-slate-950">
                Sections
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["text", "code", "note", "tip", "example"] as LessonSection["type"][]).map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => addSection(type)}
                    className="min-h-10 rounded-md border border-slate-300 px-3 text-xs font-semibold capitalize text-slate-800"
                  >
                    Add {type}
                  </button>
                ),
              )}
            </div>
          </div>

          {sections.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-5 text-sm text-slate-600">
              No lesson sections yet.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {sections.map((section, index) => (
                <article
                  key={section.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                      {section.type} section
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveSection(index, -1)}
                        className="min-h-10 rounded-md border border-slate-300 px-3 text-xs font-semibold disabled:opacity-50"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={index === sections.length - 1}
                        onClick={() => moveSection(index, 1)}
                        className="min-h-10 rounded-md border border-slate-300 px-3 text-xs font-semibold disabled:opacity-50"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSections((current) =>
                            current.filter((item) => item.id !== section.id),
                          )
                        }
                        className="min-h-10 rounded-md border border-red-200 px-3 text-xs font-semibold text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {section.type === "code" ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="text-xs font-semibold" htmlFor={`section-title-${section.id}`}>
                          Title
                        </label>
                        <input
                          id={`section-title-${section.id}`}
                          value={section.title ?? ""}
                          onChange={(event) =>
                            updateSection(section.id, { title: event.target.value })
                          }
                          className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold" htmlFor={`section-language-${section.id}`}>
                          Language
                        </label>
                        <input
                          id={`section-language-${section.id}`}
                          value={section.language}
                          onChange={(event) =>
                            updateSection(section.id, { language: event.target.value })
                          }
                          className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold" htmlFor={`section-code-${section.id}`}>
                          Code
                        </label>
                        <textarea
                          id={`section-code-${section.id}`}
                          value={section.code}
                          onChange={(event) =>
                            updateSection(section.id, { code: event.target.value })
                          }
                          rows={5}
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-3 font-mono"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold" htmlFor={`section-explanation-${section.id}`}>
                          Explanation
                        </label>
                        <textarea
                          id={`section-explanation-${section.id}`}
                          value={section.explanation ?? ""}
                          onChange={(event) =>
                            updateSection(section.id, { explanation: event.target.value })
                          }
                          rows={3}
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-3"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 grid gap-3">
                      <div>
                        <label className="text-xs font-semibold" htmlFor={`section-title-${section.id}`}>
                          Title
                        </label>
                        <input
                          id={`section-title-${section.id}`}
                          value={section.title ?? ""}
                          onChange={(event) =>
                            updateSection(section.id, { title: event.target.value })
                          }
                          className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold" htmlFor={`section-content-${section.id}`}>
                          Content
                        </label>
                        <textarea
                          id={`section-content-${section.id}`}
                          value={section.content}
                          onChange={(event) =>
                            updateSection(section.id, { content: event.target.value })
                          }
                          rows={4}
                          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-3"
                        />
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {error ? (
          <p role="alert" className="mt-5 text-sm font-semibold text-red-700">
            {error}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
          <button type="submit" className="min-h-11 rounded-md bg-green-700 px-5 py-3 text-sm font-bold text-white">
            Save Lesson
          </button>
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="min-h-11 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800"
          >
            Preview
          </button>
          <button
            ref={deleteButtonRef}
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="min-h-11 rounded-md border border-red-300 px-5 py-3 text-sm font-semibold text-red-700"
          >
            Delete Lesson
          </button>
          <Link href="/admin/lessons" className="min-h-11 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">
            Cancel
          </Link>
        </div>
      </form>

      {previewOpen ? (
        <dialog
          ref={previewDialogRef}
          aria-modal="true"
          aria-labelledby="lesson-preview-title"
          onCancel={(event) => {
            event.preventDefault();
            previewDialogRef.current?.close();
            setPreviewOpen(false);
          }}
          onClose={() => setPreviewOpen(false)}
          className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
        >
          <article className="max-h-[calc(100dvh-2.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-green-700">
              Lesson preview
            </p>
            <h2 id="lesson-preview-title" className="mt-2 text-2xl font-bold text-slate-950">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {description}
            </p>
            <div className="mt-6 space-y-5">
              {sections.map((section) =>
                section.type === "code" ? (
                  <section key={section.id} className="rounded-lg border border-slate-200 p-4">
                    {section.title ? <h3 className="font-bold text-slate-950">{section.title}</h3> : null}
                    <pre className="mt-3 overflow-x-auto rounded-md bg-slate-950 p-4 text-sm text-slate-100"><code>{section.code}</code></pre>
                    {section.explanation ? <p className="mt-3 text-sm text-slate-600">{section.explanation}</p> : null}
                  </section>
                ) : (
                  <section key={section.id} className="rounded-lg border border-slate-200 p-4">
                    {section.title ? <h3 className="font-bold text-slate-950">{section.title}</h3> : null}
                    <p className="mt-2 text-sm leading-6 text-slate-700">{section.content}</p>
                  </section>
                ),
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  previewDialogRef.current?.close();
                  setPreviewOpen(false);
                }}
                className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-semibold"
              >
                Close Preview
              </button>
            </div>
          </article>
        </dialog>
      ) : null}

      <AdminConfirmDialog
        open={deleteOpen}
        title="Delete lesson?"
        description={`This removes "${match.lesson.title}" from the temporary Admin state.`}
        confirmLabel="Delete Lesson"
        restoreFocusRef={deleteButtonRef}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          remove();
          router.push("/admin/lessons");
        }}
      />
    </div>
  );
}
