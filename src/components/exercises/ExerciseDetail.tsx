"use client";

import Link from "next/link";
import { useState } from "react";
import type { ExerciseRecord } from "@/types";

export function ExerciseDetail({ exercise }: { exercise: ExerciseRecord }) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const reset = () => {
    setAnswer("");
    setSubmitted(false);
  };

  const correct =
    exercise.answerKey !== undefined &&
    answer.trim().toLowerCase() === exercise.answerKey.trim().toLowerCase();

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <Link href="/exercises" className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-green-800 hover:text-green-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
        Back to Exercises
      </Link>

      <header className="mt-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">{exercise.courseTitle}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold capitalize text-slate-700">{exercise.difficulty}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{exercise.estimatedMinutes} min</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{exercise.title}</h1>
        <p className="mt-3 text-base leading-7 text-slate-600">{exercise.description}</p>
      </header>

      {exercise.availability !== "available" ? (
        <section className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-6" aria-labelledby="exercise-unavailable-title">
          <h2 id="exercise-unavailable-title" className="text-xl font-bold text-slate-950">
            {exercise.availability === "locked" ? "Exercise locked" : "Exercise coming soon"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This prototype activity is not accessible yet.
          </p>
        </section>
      ) : (
        <div className="mt-7 grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
          <aside className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-slate-950">Learning objective</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{exercise.objective}</p>
            {exercise.reference ? (
              <>
                <h2 className="mt-6 text-lg font-bold text-slate-950">Reference</h2>
                <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm leading-6 text-slate-100"><code>{exercise.reference}</code></pre>
              </>
            ) : null}
          </aside>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6" aria-labelledby="activity-title">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">Activity</p>
            <h2 id="activity-title" className="mt-2 text-xl font-bold text-slate-950">{exercise.topic}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">{exercise.instructions}</p>

            {exercise.codeSnippet ? (
              <pre className="mt-5 overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm leading-6 text-slate-100"><code>{exercise.codeSnippet}</code></pre>
            ) : null}

            {exercise.choices ? (
              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-slate-900">Choose an answer</legend>
                <div className="mt-3 space-y-3">
                  {exercise.choices.map((choice) => (
                    <label key={choice} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-800 has-[:checked]:border-green-700 has-[:checked]:bg-green-50">
                      <input
                        type="radio"
                        name="exercise-answer"
                        value={choice}
                        checked={answer === choice}
                        onChange={(event) => {
                          setAnswer(event.target.value);
                          setSubmitted(false);
                        }}
                        className="size-4 accent-green-700"
                      />
                      <span>{choice}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <div className="mt-5">
                <label htmlFor="exercise-response" className="block text-sm font-semibold text-slate-900">
                  {exercise.type === "code-response" ? "Written code response" : "Your response"}
                </label>
                <textarea
                  id="exercise-response"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setSubmitted(false);
                  }}
                  rows={8}
                  placeholder={exercise.type === "code-response" ? "Write the approach or code you would use..." : "Enter your response..."}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-mono text-sm leading-6 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
                />
                {exercise.type === "code-response" ? (
                  <p className="mt-2 text-xs text-slate-500">
                    Prototype text field only. This response is not executed or automatically graded.
                  </p>
                ) : null}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={!answer.trim()}
                className="min-h-11 rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
              >
                {exercise.answerKey ? "Submit Answer" : "Mark Complete"}
              </button>
              <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
                Reset
              </button>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-lg border p-4 text-sm leading-6 ${exercise.answerKey ? (correct ? "border-green-200 bg-green-50 text-green-900" : "border-amber-200 bg-amber-50 text-amber-950") : "border-slate-200 bg-slate-50 text-slate-700"}`}
              >
                {exercise.answerKey
                  ? correct
                    ? `Correct. ${exercise.feedback ?? ""}`
                    : `Not quite. ${exercise.feedback ?? "Review the reference and try again."}`
                  : "Prototype response recorded locally for this visit. No permanent completion or grade was saved."}
              </div>
            ) : null}
          </section>
        </div>
      )}
    </div>
  );
}
