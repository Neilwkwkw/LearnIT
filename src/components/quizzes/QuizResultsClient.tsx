"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { QuizRecord } from "@/types";
import {
  getSubmittedQuizAttempt,
} from "@/lib/quiz-attempt-registry";
import { QuizResults } from "@/components/quizzes/QuizResults";

function subscribeToAttemptRegistry() {
  return () => {};
}

function getAttemptServerSnapshot() {
  return null;
}

export function QuizResultsClient({
  quiz,
  attemptId,
}: {
  quiz: QuizRecord;
  attemptId: string | null;
}) {
  const attempt = useSyncExternalStore(
    subscribeToAttemptRegistry,
    () => getSubmittedQuizAttempt(attemptId, quiz),
    getAttemptServerSnapshot,
  );

  if (!attempt) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
          <h1 className="text-2xl font-bold text-slate-950">
            Quiz result unavailable
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Open this quiz and complete a valid local attempt before viewing results.
            No result was invented.
          </p>
          <Link
            href={`/quizzes/${quiz.slug}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            Open Quiz
          </Link>
        </section>
      </div>
    );
  }

  return <QuizResults quiz={quiz} answers={attempt.answers} />;
}
