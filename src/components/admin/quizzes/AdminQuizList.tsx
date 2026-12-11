"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog";
import type { QuizRecord } from "@/types";
import { createAdminId } from "@/lib/admin-ids";
import { AdminQuizPreviewDialog } from "@/components/admin/quizzes/AdminQuizPreviewDialog";

export function AdminQuizList() {
  const { quizzes, addQuiz, updateQuiz, deleteQuiz, addActivity } =
    useAdminState();
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("all");
  const [editing, setEditing] = useState<QuizRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<QuizRecord | null>(null);
  const [preview, setPreview] = useState<QuizRecord | null>(null);
  const [editorError, setEditorError] = useState("");
  const quizDialogRef = useRef<HTMLDialogElement>(null);
  const quizTitleRef = useRef<HTMLInputElement>(null);
  const quizPreviewTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!editing) return;
    const dialog = quizDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    quizTitleRef.current?.focus();
  }, [editing]);


  const courses = Array.from(new Set(quizzes.map((quiz) => quiz.courseTitle)));
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return quizzes.filter(
      (quiz) =>
        (!normalized ||
          quiz.title.toLowerCase().includes(normalized) ||
          quiz.topic.toLowerCase().includes(normalized)) &&
        (course === "all" || quiz.courseTitle === course),
    );
  }, [quizzes, query, course]);

  const startAdd = () => {
    const quizId = createAdminId("quiz");
    const questionId = createAdminId("question");
    const choiceA = createAdminId("choice");
    const choiceB = createAdminId("choice");
    setEditorError("");
    setEditing({
      id: quizId,
      slug: quizId,
      title: "New Demonstration Quiz",
      description: "Temporary quiz description.",
      courseSlug: "html-fundamentals",
      courseTitle: "HTML Fundamentals",
      topic: "New topic",
      difficulty: "beginner",
      estimatedMinutes: 5,
      availability: "available",
      questions: [
        {
          id: questionId,
          prompt: "What is the purpose of this demonstration question?",
          choices: [
            { id: choiceA, text: "Option A" },
            { id: choiceB, text: "Option B" },
          ],
          correctChoiceId: choiceA,
          explanation: "Demonstration explanation.",
        },
      ],
    });
  };

  const save = () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.description.trim()) {
      setEditorError("Quiz title and description are required.");
      return;
    }
    if (editing.questions.length === 0) {
      setEditorError("A quiz must contain at least one question.");
      return;
    }
    const invalidQuestion = editing.questions.find(
      (question) =>
        !question.prompt.trim() ||
        question.choices.length < 2 ||
        question.choices.some((choice) => !choice.text.trim()) ||
        !question.choices.some(
          (choice) => choice.id === question.correctChoiceId,
        ),
    );
    if (invalidQuestion) {
      setEditorError(
        "Every question needs a prompt, at least two choices, and one valid correct choice.",
      );
      return;
    }
    setEditorError("");
    if (quizzes.some((quiz) => quiz.id === editing.id)) {
      updateQuiz(editing.slug, editing);
      addActivity({
        id: createAdminId("activity-quiz-edit"),
        type: "quiz",
        administrator: "Admin",
        action: "Edited quiz",
        target: editing.title,
        date: new Date().toISOString(),
        details: "Demonstration quiz draft updated.",
      });
    } else {
      addQuiz(editing);
      addActivity({
        id: createAdminId("activity-quiz-add"),
        type: "quiz",
        administrator: "Admin",
        action: "Added quiz",
        target: editing.title,
        date: new Date().toISOString(),
        details: "Temporary quiz added.",
      });
    }
    setEditing(null);
  };

  const updateChoice = (
    questionId: string,
    choiceId: string,
    text: string,
  ) => {
    if (!editing) return;
    setEditing({
      ...editing,
      questions: editing.questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              choices: question.choices.map((choice) =>
                choice.id === choiceId ? { ...choice, text } : choice,
              ),
            }
          : question,
      ),
    });
  };

  const addChoice = (questionId: string) => {
    if (!editing) return;
    const choiceId = createAdminId("choice");
    setEditing({
      ...editing,
      questions: editing.questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              choices: [
                ...question.choices,
                { id: choiceId, text: "New choice" },
              ],
            }
          : question,
      ),
    });
  };

  const removeChoice = (questionId: string, choiceId: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      questions: editing.questions.map((question) => {
        if (question.id !== questionId) return question;
        const choices = question.choices.filter(
          (choice) => choice.id !== choiceId,
        );
        return {
          ...question,
          choices,
          correctChoiceId:
            question.correctChoiceId === choiceId
              ? choices[0]?.id ?? ""
              : question.correctChoiceId,
        };
      }),
    });
  };

  const addQuestion = () => {
    if (!editing) return;
    const questionId = createAdminId("question");
    const choiceA = createAdminId("choice");
    const choiceB = createAdminId("choice");
    setEditing({
      ...editing,
      questions: [
        ...editing.questions,
        {
          id: questionId,
          prompt: "New demonstration question",
          choices: [
            { id: choiceA, text: "Choice A" },
            { id: choiceB, text: "Choice B" },
          ],
          correctChoiceId: choiceA,
          explanation: "Demonstration explanation.",
        },
      ],
    });
  };

  const removeQuestion = (questionId: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      questions: editing.questions.filter(
        (question) => question.id !== questionId,
      ),
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Quizzes"
        description="Demonstration quiz management with temporary question and choice editing."
        action={
          <button type="button" onClick={startAdd} className="min-h-11 rounded-md bg-green-700 px-4 py-2 text-sm font-bold text-white">
            Add Quiz
          </button>
        }
      />
      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
        <div>
          <label htmlFor="quiz-search" className="text-sm font-semibold text-slate-900">Search quizzes</label>
          <input id="quiz-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="quiz-course" className="text-sm font-semibold text-slate-900">Course</label>
          <select id="quiz-course" value={course} onChange={(event) => setCourse(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All courses</option>
            {courses.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((quiz) => (
          <article key={quiz.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap gap-2">
              <AdminStatusBadge label={quiz.difficulty} tone="slate" />
              <AdminStatusBadge label={quiz.availability} tone={quiz.availability === "available" ? "green" : "slate"} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-950">{quiz.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{quiz.description}</p>
            <p className="mt-4 text-sm text-slate-500">{quiz.courseTitle} · {quiz.questions.length} questions</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => setEditing({ ...quiz, questions: quiz.questions.map((q) => ({ ...q, choices: q.choices.map((c) => ({ ...c })) })) })} className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-semibold">Edit</button>
              <button
                type="button"
                ref={quizPreviewTriggerRef}
                onClick={() => setPreview(quiz)}
                className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-semibold"
              >
                Preview
              </button>
              <button type="button" onClick={() => setDeleteTarget(quiz)} className="min-h-11 rounded-md border border-red-200 px-3 text-sm font-semibold text-red-700">Delete</button>
            </div>
          </article>
        ))}
      </div>

      {editing ? (
        <dialog
          ref={quizDialogRef}
          aria-modal="true"
          aria-labelledby="quiz-editor-title"
          onCancel={(event) => {
            event.preventDefault();
            setEditing(null);
          }}
          className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none place-items-center border-0 bg-transparent p-5 backdrop:bg-slate-950/40"
        >
          <div className="max-h-[calc(100dvh-2.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6">
            <h2 id="quiz-editor-title" className="text-xl font-bold text-slate-950">Quiz Editor</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quiz-title" className="text-sm font-semibold">Title</label>
                <input ref={quizTitleRef} id="quiz-title" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
              </div>
              <div>
                <label htmlFor="quiz-topic" className="text-sm font-semibold">Topic</label>
                <input id="quiz-topic" value={editing.topic} onChange={(event) => setEditing({ ...editing, topic: event.target.value })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quiz-description" className="text-sm font-semibold">Description</label>
                <textarea id="quiz-description" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} rows={3} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3" />
              </div>
              <div>
                <label htmlFor="quiz-availability-editor" className="text-sm font-semibold">Availability</label>
                <select id="quiz-availability-editor" value={editing.availability} onChange={(event) => setEditing({ ...editing, availability: event.target.value as QuizRecord["availability"] })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
                  <option value="available">Available</option>
                  <option value="locked">Locked</option>
                  <option value="coming-soon">Coming Soon</option>
                </select>
              </div>
            </div>
            <fieldset className="mt-6">
              <legend className="font-bold text-slate-950">Questions</legend>
              <div className="mt-3 space-y-3">
                {editing.questions.map((question, index) => (
                  <div key={question.id} className="rounded-lg border border-slate-200 p-4">
                    <label htmlFor={`question-${question.id}`} className="text-sm font-semibold">Question {index + 1}</label>
                    <input id={`question-${question.id}`} value={question.prompt} onChange={(event) => setEditing({ ...editing, questions: editing.questions.map((item) => item.id === question.id ? { ...item, prompt: event.target.value } : item) })} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
                    <div className="mt-3">
                      <label htmlFor={`correct-${question.id}`} className="text-xs font-semibold text-slate-700">Correct choice</label>
                      <select id={`correct-${question.id}`} value={question.correctChoiceId} onChange={(event) => setEditing({ ...editing, questions: editing.questions.map((item) => item.id === question.id ? { ...item, correctChoiceId: event.target.value } : item) })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3">
                        {question.choices.map((choice) => <option key={choice.id} value={choice.id}>{choice.text}</option>)}
                      </select>
                    </div>
                    <div className="mt-3 space-y-2">
                      {question.choices.map((choice, choiceIndex) => (
                        <div key={choice.id} className="flex items-center gap-2">
                          <label htmlFor={`choice-${choice.id}`} className="sr-only">
                            Choice {choiceIndex + 1}
                          </label>
                          <input
                            id={`choice-${choice.id}`}
                            value={choice.text}
                            onChange={(event) =>
                              updateChoice(
                                question.id,
                                choice.id,
                                event.target.value,
                              )
                            }
                            className="min-h-11 min-w-0 flex-1 rounded-md border border-slate-300 px-3"
                          />
                          <button
                            type="button"
                            disabled={question.choices.length <= 2}
                            onClick={() =>
                              removeChoice(question.id, choice.id)
                            }
                            className="min-h-11 rounded-md border border-red-200 px-3 text-xs font-semibold text-red-700 disabled:opacity-50"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => addChoice(question.id)}
                        className="min-h-10 rounded-md border border-slate-300 px-3 text-xs font-semibold"
                      >
                        Add Choice
                      </button>
                      <button
                        type="button"
                        onClick={() => removeQuestion(question.id)}
                        className="min-h-10 rounded-md border border-red-200 px-3 text-xs font-semibold text-red-700"
                      >
                        Remove Question
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
            <div className="mt-4">
              <button
                type="button"
                onClick={addQuestion}
                className="min-h-10 rounded-md border border-slate-300 px-3 text-xs font-semibold"
              >
                Add Question
              </button>
            </div>
            {editorError ? (
              <p role="alert" className="mt-4 text-sm font-semibold text-red-700">
                {editorError}
              </p>
            ) : null}
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-semibold">Cancel</button>
              <button type="button" onClick={save} className="min-h-11 rounded-md bg-green-700 px-4 text-sm font-bold text-white">Save Quiz</button>
            </div>
          </div>
        </dialog>
      ) : null}
      <AdminConfirmDialog open={deleteTarget !== null} title="Delete quiz?" description="The quiz will be removed only from temporary Admin state." confirmLabel="Delete Quiz" onCancel={() => setDeleteTarget(null)} onConfirm={() => {
        if (!deleteTarget) return;
        deleteQuiz(deleteTarget.slug);
        addActivity({ id: createAdminId("activity-quiz-delete"), type: "quiz", administrator: "Admin", action: "Deleted quiz", target: deleteTarget.title, date: new Date().toISOString(), details: "Demonstration quiz removed." });
        setDeleteTarget(null);
      }} />
      <AdminQuizPreviewDialog
        quiz={preview}
        open={preview !== null}
        onClose={() => setPreview(null)}
        restoreFocusRef={quizPreviewTriggerRef}
      />
    </div>
  );
}
