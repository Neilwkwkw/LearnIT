"use client";

import { useEffect, useRef } from "react";
import type { QuizRecord } from "@/types";

export function AdminQuizPreviewDialog({
  quiz,
  open,
  onClose,
  restoreFocusRef,
}: {
  quiz: QuizRecord | null;
  open: boolean;
  onClose: () => void;
  restoreFocusRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !quiz) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
  }, [open, quiz]);

  const closePreview = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
    window.requestAnimationFrame(() => restoreFocusRef.current?.focus());
  };

  if (!open || !quiz) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby="quiz-preview-title"
      onCancel={(event) => {
        event.preventDefault();
        closePreview();
      }}
      onClose={onClose}
      className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
    >
      <div className="max-h-[calc(100dvh-2.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-green-700">
          Admin answer-key preview
        </p>
        <h2
          id="quiz-preview-title"
          className="mt-2 text-2xl font-bold text-slate-950"
        >
          {quiz.title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {quiz.description}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-4 text-sm">
          <div>
            <dt className="text-slate-500">Course</dt>
            <dd className="mt-1 font-semibold">{quiz.courseTitle}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Difficulty</dt>
            <dd className="mt-1 font-semibold capitalize">{quiz.difficulty}</dd>
          </div>
        </dl>
        <div className="mt-5 space-y-4">
          {quiz.questions.map((question, index) => (
            <article
              key={question.id}
              className="rounded-lg border border-slate-200 p-4"
            >
              <p className="text-sm font-bold text-slate-950">
                Question {index + 1}: {question.prompt}
              </p>
              <ul className="mt-3 space-y-2">
                {question.choices.map((choice) => (
                  <li
                    key={choice.id}
                    className={`rounded-md border px-3 py-2 text-sm ${
                      choice.id === question.correctChoiceId
                        ? "border-green-300 bg-green-50 text-green-900"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    {choice.text}
                    {choice.id === question.correctChoiceId
                      ? " · Answer key"
                      : ""}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            ref={closeRef}
            type="button"
            onClick={closePreview}
            className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            Close Preview
          </button>
        </div>
      </div>
    </dialog>
  );
}
