import type { QuizRecord } from "@/types";

export type SubmittedQuizAttempt = {
  id: string;
  quizSlug: string;
  status: "submitted";
  answers: Record<string, string>;
};

const submittedAttempts = new Map<string, SubmittedQuizAttempt>();

function createAttemptId(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `quiz-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function registerSubmittedQuizAttempt(
  quiz: QuizRecord,
  submittedAnswers: Record<string, string>,
): SubmittedQuizAttempt | null {
  if (quiz.availability !== "available" || quiz.questions.length === 0) {
    return null;
  }

  const validatedAnswers: Record<string, string> = {};

  for (const [questionId, choiceId] of Object.entries(submittedAnswers)) {
    const question = quiz.questions.find((item) => item.id === questionId);
    if (!question || !question.choices.some((choice) => choice.id === choiceId)) {
      return null;
    }
    validatedAnswers[questionId] = choiceId;
  }

  const id = createAttemptId();
  const attempt: SubmittedQuizAttempt = {
    id,
    quizSlug: quiz.slug,
    status: "submitted",
    answers: validatedAnswers,
  };

  submittedAttempts.set(id, attempt);
  return attempt;
}

export function getSubmittedQuizAttempt(
  attemptId: string | null,
  quiz: QuizRecord,
): SubmittedQuizAttempt | null {
  if (!attemptId) return null;

  const attempt = submittedAttempts.get(attemptId);
  if (
    !attempt ||
    attempt.status !== "submitted" ||
    attempt.quizSlug !== quiz.slug ||
    quiz.availability !== "available" ||
    quiz.questions.length === 0
  ) {
    return null;
  }

  for (const [questionId, choiceId] of Object.entries(attempt.answers)) {
    const question = quiz.questions.find((item) => item.id === questionId);
    if (!question || !question.choices.some((choice) => choice.id === choiceId)) {
      return null;
    }
  }

  return attempt;
}
