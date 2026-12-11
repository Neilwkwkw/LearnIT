import Link from "next/link";
import type { QuizRecord } from "@/types";

export function QuizResults({
  quiz,
  answers,
}: {
  quiz: QuizRecord;
  answers: Record<string, string>;
}) {
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  quiz.questions.forEach((question) => {
    const selected = answers[question.id];
    if (!selected) unanswered += 1;
    else if (selected === question.correctChoiceId) correct += 1;
    else incorrect += 1;
  });

  const percentage =
    quiz.questions.length > 0
      ? Math.round((correct / quiz.questions.length) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <Link href="/quizzes" className="inline-flex min-h-11 items-center text-sm font-semibold text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
        Back to Quizzes
      </Link>

      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Prototype result</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">{quiz.title}</h1>
        <p className="mt-3 text-sm text-slate-600">This local result is not an official academic score and was not permanently saved.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Percentage</p><p className="mt-1 text-2xl font-bold text-slate-950">{percentage}%</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Correct</p><p className="mt-1 text-2xl font-bold text-green-800">{correct}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Incorrect</p><p className="mt-1 text-2xl font-bold text-amber-800">{incorrect}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Unanswered</p><p className="mt-1 text-2xl font-bold text-slate-700">{unanswered}</p></div>
        </div>
      </header>

      <section className="mt-6" aria-labelledby="answer-review-title">
        <h2 id="answer-review-title" className="text-xl font-bold text-slate-950">Answer Review</h2>
        <div className="mt-4 space-y-4">
          {quiz.questions.map((question, index) => {
            const selected = answers[question.id];
            const status = !selected ? "Unanswered" : selected === question.correctChoiceId ? "Correct" : "Incorrect";
            const correctChoice = question.choices.find((choice) => choice.id === question.correctChoiceId);
            const selectedChoice = question.choices.find((choice) => choice.id === selected);
            return (
              <article key={question.id} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-bold text-slate-950">Question {index + 1}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${status === "Correct" ? "bg-green-50 text-green-800" : status === "Incorrect" ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-slate-700"}`}>{status}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-800">{question.prompt}</p>
                <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-slate-500">Your answer</dt><dd className="mt-1 font-semibold text-slate-900">{selectedChoice?.text ?? "No answer"}</dd></div>
                  <div><dt className="text-slate-500">Correct answer</dt><dd className="mt-1 font-semibold text-slate-900">{correctChoice?.text}</dd></div>
                </dl>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-600"><strong className="text-slate-800">Explanation:</strong> {question.explanation}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
