"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog";
import type { ExerciseRecord } from "@/types";
import { createAdminId } from "@/lib/admin-ids";

export function AdminExerciseList() {
  const { exercises, addExercise, updateExercise, deleteExercise, addActivity } =
    useAdminState();
  const [query, setQuery] = useState("");
  const [availability, setAvailability] = useState("all");
  const [editing, setEditing] = useState<ExerciseRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ExerciseRecord | null>(null);
  const [preview, setPreview] = useState<ExerciseRecord | null>(null);
  const exerciseDialogRef = useRef<HTMLDialogElement>(null);
  const exerciseTitleRef = useRef<HTMLInputElement>(null);
  const exercisePreviewRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!editing) return;
    const dialog = exerciseDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    exerciseTitleRef.current?.focus();
  }, [editing]);

  useEffect(() => {
    if (!preview) return;
    const dialog = exercisePreviewRef.current;
    if (dialog && !dialog.open) {
      window.requestAnimationFrame(() => {
        if (exercisePreviewRef.current && !exercisePreviewRef.current.open) {
          exercisePreviewRef.current.showModal();
        }
      });
    }
  }, [preview]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return exercises.filter(
      (exercise) =>
        (!normalized ||
          exercise.title.toLowerCase().includes(normalized) ||
          exercise.courseTitle.toLowerCase().includes(normalized)) &&
        (availability === "all" || exercise.availability === availability),
    );
  }, [exercises, query, availability]);

  const startAdd = () => {
    const id = createAdminId("exercise");
    setEditing({
      id,
      slug: `${id}-draft`,
      title: "New Demonstration Exercise",
      description: "Temporary exercise description.",
      courseSlug: "html-fundamentals",
      courseTitle: "HTML Fundamentals",
      topic: "New topic",
      difficulty: "beginner",
      estimatedMinutes: 5,
      availability: "available",
      type: "knowledge-check",
      objective: "Practice one beginner programming concept.",
      instructions: "Choose an answer.",
      choices: ["Option A", "Option B"],
      answerKey: "Option A",
      feedback: "Demonstration feedback.",
    });
  };

  const save = () => {
    if (!editing) return;
    if (
      exercises.some(
        (exercise) =>
          exercise.id !== editing.id && exercise.slug === editing.slug,
      )
    ) {
      return;
    }
    if (exercises.some((exercise) => exercise.id === editing.id)) {
      updateExercise(editing.slug, editing);
      addActivity({
        id: createAdminId("activity-exercise-edit"),
        type: "exercise",
        administrator: "Admin",
        action: "Edited exercise",
        target: editing.title,
        date: new Date().toISOString(),
        details: "Demonstration exercise changes.",
      });
    } else {
      addExercise(editing);
      addActivity({
        id: createAdminId("activity-exercise-add"),
        type: "exercise",
        administrator: "Admin",
        action: "Added exercise",
        target: editing.title,
        date: new Date().toISOString(),
        details: "Temporary exercise added.",
      });
    }
    setEditing(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Exercises"
        description="Demonstration exercise listing and basic editor."
        action={
          <button
            type="button"
            onClick={startAdd}
            className="min-h-11 rounded-md bg-green-700 px-4 py-2 text-sm font-bold text-white"
          >
            Add Exercise
          </button>
        }
      />
      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
        <div>
          <label htmlFor="exercise-search" className="text-sm font-semibold text-slate-900">Search exercises</label>
          <input id="exercise-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="exercise-availability" className="text-sm font-semibold text-slate-900">Availability</label>
          <select id="exercise-availability" value={availability} onChange={(event) => setAvailability(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All availability</option>
            <option value="available">Available</option>
            <option value="locked">Locked</option>
            <option value="coming-soon">Coming Soon</option>
          </select>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((exercise) => (
          <article key={exercise.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap gap-2">
              <AdminStatusBadge label={exercise.difficulty} tone="slate" />
              <AdminStatusBadge label={exercise.availability} tone={exercise.availability === "available" ? "green" : "slate"} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-950">{exercise.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{exercise.description}</p>
            <p className="mt-4 text-sm text-slate-500">{exercise.courseTitle} · {exercise.estimatedMinutes} min</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => setEditing({ ...exercise, choices: exercise.choices ? [...exercise.choices] : undefined })} className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-semibold">Edit</button>
              <button type="button" onClick={() => setPreview(exercise)} className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-semibold">Preview</button>
              <button type="button" onClick={() => setDeleteTarget(exercise)} className="min-h-11 rounded-md border border-red-200 px-3 text-sm font-semibold text-red-700">Delete</button>
            </div>
          </article>
        ))}
      </div>

      {editing ? (
        <dialog
          ref={exerciseDialogRef}
          onCancel={(event) => {
            event.preventDefault();
            setEditing(null);
          }}
          aria-modal="true"
          aria-labelledby="exercise-editor-title"
          className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
        >
          <form
            onSubmit={(event) => { event.preventDefault(); save(); }}
            className="w-full max-w-lg rounded-xl bg-white p-6"
          >
            <h2 id="exercise-editor-title" className="text-xl font-bold text-slate-950">Edit Exercise</h2>
            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="exercise-title" className="text-sm font-semibold">Title</label>
                <input ref={exerciseTitleRef} id="exercise-title" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
              </div>
              <div>
                <label htmlFor="exercise-description" className="text-sm font-semibold">Description</label>
                <textarea id="exercise-description" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} rows={3} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3" />
              </div>
              <div>
                <label htmlFor="exercise-availability-editor" className="text-sm font-semibold">Availability</label>
                <select id="exercise-availability-editor" value={editing.availability} onChange={(event) => setEditing({ ...editing, availability: event.target.value as ExerciseRecord["availability"] })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
                  <option value="available">Available</option>
                  <option value="locked">Locked</option>
                  <option value="coming-soon">Coming Soon</option>
                </select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-semibold">Cancel</button>
              <button type="submit" className="min-h-11 rounded-md bg-green-700 px-4 text-sm font-bold text-white">Save</button>
            </div>
          </form>
        </dialog>
      ) : null}
      {preview ? (
        <dialog
          ref={exercisePreviewRef}
          aria-modal="true"
          aria-labelledby="exercise-preview-title"
          onCancel={(event) => {
            event.preventDefault();
            exercisePreviewRef.current?.close();
            setPreview(null);
          }}
          onClose={() => setPreview(null)}
          className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
        >
          <article className="max-h-[calc(100dvh-2.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-green-700">
              Admin exercise preview
            </p>
            <h2 id="exercise-preview-title" className="mt-2 text-2xl font-bold text-slate-950">
              {preview.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{preview.description}</p>
            <dl className="mt-5 grid gap-3 border-y border-slate-100 py-4 text-sm sm:grid-cols-2">
              <div><dt className="text-slate-500">Course</dt><dd className="mt-1 font-semibold">{preview.courseTitle}</dd></div>
              <div><dt className="text-slate-500">Topic</dt><dd className="mt-1 font-semibold">{preview.topic}</dd></div>
              <div><dt className="text-slate-500">Difficulty</dt><dd className="mt-1 font-semibold capitalize">{preview.difficulty}</dd></div>
              <div><dt className="text-slate-500">Estimated time</dt><dd className="mt-1 font-semibold">{preview.estimatedMinutes} min</dd></div>
            </dl>
            <h3 className="mt-5 font-bold text-slate-950">Learning objective</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{preview.objective}</p>
            <h3 className="mt-5 font-bold text-slate-950">Instructions</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{preview.instructions}</p>
            {preview.codeSnippet ? (
              <pre className="mt-4 overflow-x-auto rounded-md bg-slate-950 p-4 text-sm text-slate-100"><code>{preview.codeSnippet}</code></pre>
            ) : null}
            {preview.reference ? (
              <pre className="mt-4 overflow-x-auto rounded-md bg-slate-950 p-4 text-sm text-slate-100"><code>{preview.reference}</code></pre>
            ) : null}
            {preview.choices ? (
              <ul className="mt-5 space-y-2">
                {preview.choices.map((choice) => (
                  <li key={choice} className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700">
                    {choice}
                  </li>
                ))}
              </ul>
            ) : null}
            {preview.type === "code-response" ? (
              <p className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                Code Response preview only. It does not execute or grade code.
              </p>
            ) : null}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  exercisePreviewRef.current?.close();
                  setPreview(null);
                }}
                className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-semibold"
              >
                Close Preview
              </button>
            </div>
          </article>
        </dialog>
      ) : null}
      <AdminConfirmDialog open={deleteTarget !== null} title="Delete exercise?" description="The exercise will be removed only from temporary Admin state." confirmLabel="Delete Exercise" onCancel={() => setDeleteTarget(null)} onConfirm={() => {
        if (!deleteTarget) return;
        deleteExercise(deleteTarget.slug);
        addActivity({ id: createAdminId("activity-exercise-delete"), type: "exercise", administrator: "Admin", action: "Deleted exercise", target: deleteTarget.title, date: new Date().toISOString(), details: "Demonstration exercise removed." });
        setDeleteTarget(null);
      }} />
    </div>
  );
}
