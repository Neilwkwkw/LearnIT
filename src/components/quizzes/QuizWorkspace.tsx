"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { QuizRecord } from "@/types";
import { registerSubmittedQuizAttempt } from "@/lib/quiz-attempt-registry";

type Stage = "instructions" | "question" | "review";

export function QuizWorkspace({ quiz }: { quiz: QuizRecord }) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("instructions");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submitTriggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!confirmOpen || !dialogRef.current) return;

    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    cancelButtonRef.current?.focus();

    const closeDialog = () => {
      if (dialog.open) dialog.close();
      setConfirmOpen(false);
      window.requestAnimationFrame(() => submitTriggerRef.current?.focus());
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (dialog.open) dialog.close();
    };
  }, [confirmOpen]);

  if (quiz.availability !== "available" || quiz.questions.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-6 lg:px-8">
        <Link href="/quizzes" className="text-sm font-semibold text-green-800">Back to Quizzes</Link>
        <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h1 className="text-2xl font-bold text-slate-950">{quiz.title}</h1>
          <p className="mt-2 text-sm text-slate-600">
            {quiz.availability === "coming-soon" ? "This quiz is coming soon." : "This quiz is currently locked."}
          </p>
        </section>
      </div>
    );
  }

  const question = quiz.questions[questionIndex];
  const answeredCount = quiz.questions.filter((item) => answers[item.id]).length;
  const unansweredCount = quiz.questions.length - answeredCount;

  const submitAttempt = () => {
    if (submitted) return;
    if (dialogRef.current?.open) dialogRef.current.close();
    setConfirmOpen(false);
    window.requestAnimationFrame(() => submitTriggerRef.current?.focus());
    const attempt = registerSubmittedQuizAttempt(quiz, answers);
    if (!attempt) return;
    setSubmitted(true);
    router.push(`/quizzes/${quiz.slug}/results?attempt=${encodeURIComponent(attempt.id)}`);
  };

  if (stage === "instructions") {
    return (
      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-6 lg:px-8">
        <Link href="/quizzes" className="inline-flex min-h-11 items-center text-sm font-semibold text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Back to Quizzes</Link>
        <article className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-bold text-green-700">Prototype quiz</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950">{quiz.title}</h1>
          <p className="mt-3 text-base leading-7 text-slate-600">{quiz.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-5 sm:grid-cols-4">
            <div><dt className="text-xs text-slate-500">Course</dt><dd className="mt-1 text-sm font-bold text-slate-900">{quiz.courseTitle}</dd></div>
            <div><dt className="text-xs text-slate-500">Topic</dt><dd className="mt-1 text-sm font-bold text-slate-900">{quiz.topic}</dd></div>
            <div><dt className="text-xs text-slate-500">Questions</dt><dd className="mt-1 text-sm font-bold text-slate-900">{quiz.questions.length}</dd></div>
            <div><dt className="text-xs text-slate-500">Estimated time</dt><dd className="mt-1 text-sm font-bold text-slate-900">{quiz.estimatedMinutes} min</dd></div>
          </dl>
          <h2 className="mt-6 text-lg font-bold text-slate-950">Instructions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
            <li>Select one answer for each question.</li>
            <li>You may return and change answers before submitting.</li>
            <li>This attempt is local to this visit and is not permanently saved.</li>
          </ul>
          <button type="button" onClick={() => setStage("question")} className="mt-7 min-h-11 rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Start Quiz</button>
        </article>
      </div>
    );
  }

  if (stage === "review") {
    return (
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-950">Review your answers</h1>
        <p className="mt-3 text-sm text-slate-600">{answeredCount} answered, {unansweredCount} unanswered.</p>
        <div className="mt-6 grid gap-3">
          {quiz.questions.map((item, index) => (
            <div key={item.id} className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-slate-950">Question {index + 1}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {answers[item.id]
                    ? item.choices.find((choice) => choice.id === answers[item.id])?.text
                    : "Unanswered"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuestionIndex(index);
                  setStage("question");
                }}
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            ref={submitTriggerRef}
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="min-h-11 rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            Submit Quiz
          </button>
          <button type="button" onClick={() => setStage("question")} className="min-h-11 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Return to Questions</button>
        </div>

        {confirmOpen ? (
          <dialog
            ref={dialogRef}
            aria-modal="true"
            aria-labelledby="submit-title"
            onCancel={(event) => {
              event.preventDefault();
              if (dialogRef.current?.open) dialogRef.current.close();
              setConfirmOpen(false);
              window.requestAnimationFrame(() => submitTriggerRef.current?.focus());
            }}
            className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
          >
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <h2 id="submit-title" className="text-xl font-bold text-slate-950">Submit prototype attempt?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {unansweredCount > 0
                  ? `${unansweredCount} question${unansweredCount === 1 ? "" : "s"} remain unanswered and will be counted as unanswered.`
                  : "All questions have answers."}
              </p>
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  ref={cancelButtonRef}
                  type="button"
                  onClick={() => {
                    if (dialogRef.current?.open) dialogRef.current.close();
                    setConfirmOpen(false);
                    window.requestAnimationFrame(() => submitTriggerRef.current?.focus());
                  }}
                  className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  Return
                </button>
                <button type="button" onClick={submitAttempt} disabled={submitted} className="min-h-11 rounded-lg bg-green-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Confirm Submission</button>
              </div>
            </div>
          </dialog>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-700">Question {questionIndex + 1} of {quiz.questions.length}</p>
        <button type="button" onClick={() => setStage("review")} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Review Answers</button>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Quiz progress" aria-valuemin={1} aria-valuemax={quiz.questions.length} aria-valuenow={questionIndex + 1}>
        <div className="h-full bg-green-700" style={{ width: `${((questionIndex + 1) / quiz.questions.length) * 100}%` }} />
      </div>

      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <h1 className="text-xl font-bold leading-8 text-slate-950 sm:text-2xl">{question.prompt}</h1>
        <fieldset className="mt-6">
          <legend className="sr-only">Answer choices for question {questionIndex + 1}</legend>
          <div className="space-y-3">
            {question.choices.map((choice) => (
              <label key={choice.id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-800 has-[:checked]:border-green-700 has-[:checked]:bg-green-50">
                <input
                  type="radio"
                  name={question.id}
                  value={choice.id}
                  checked={answers[question.id] === choice.id}
                  onChange={() => setAnswers((current) => ({ ...current, [question.id]: choice.id }))}
                  className="size-4 accent-green-700"
                />
                <span>{choice.text}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <nav className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5" aria-label="Quiz question navigation">
          <button type="button" onClick={() => setQuestionIndex((current) => Math.max(0, current - 1))} disabled={questionIndex === 0} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Previous</button>
          <button type="button" onClick={() => setQuestionIndex((current) => Math.min(quiz.questions.length - 1, current + 1))} disabled={questionIndex === quiz.questions.length - 1} className="min-h-11 rounded-lg bg-green-700 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">Next</button>
        </nav>
      </article>

      <nav className="mt-5 flex flex-wrap gap-2" aria-label="Question overview">
        {quiz.questions.map((item, index) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setQuestionIndex(index)}
            aria-label={`Question ${index + 1}${answers[item.id] ? ", answered" : ", unanswered"}`}
            aria-current={index === questionIndex ? "step" : undefined}
            className={`grid size-11 place-items-center rounded-lg border text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${index === questionIndex ? "border-green-700 bg-green-700 text-white" : answers[item.id] ? "border-green-200 bg-green-50 text-green-900" : "border-slate-300 bg-white text-slate-700"}`}
          >
            {index + 1}
          </button>
        ))}
      </nav>
    </div>
  );
}
