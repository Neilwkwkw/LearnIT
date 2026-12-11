"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { exerciseMock } from "@/data/exercise-mock";
import { CatalogFilter } from "@/components/assessment/CatalogFilter";

export function ExerciseCatalog() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("all");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [availability, setAvailability] = useState("all");

  const courses = Array.from(
    new Set(exerciseMock.map((exercise) => exercise.courseTitle)),
  );
  const topics = Array.from(new Set(exerciseMock.map((exercise) => exercise.topic)));

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return exerciseMock.filter((exercise) => {
      return (
        (!normalized ||
          exercise.title.toLowerCase().includes(normalized) ||
          exercise.topic.toLowerCase().includes(normalized) ||
          exercise.description.toLowerCase().includes(normalized)) &&
        (course === "all" || exercise.courseTitle === course) &&
        (topic === "all" || exercise.topic === topic) &&
        (difficulty === "all" || exercise.difficulty === difficulty) &&
        (availability === "all" || exercise.availability === availability)
      );
    });
  }, [query, course, topic, difficulty, availability]);

  const reset = () => {
    setQuery("");
    setCourse("all");
    setTopic("all");
    setDifficulty("all");
    setAvailability("all");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
          Practice
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Exercises
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Practice programming concepts through short, beginner-friendly activities.
        </p>
      </header>

      <section className="mt-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-5" aria-label="Exercise filters">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(4,.7fr)_auto]">
          <div>
            <label htmlFor="exercise-search" className="block text-sm font-semibold text-slate-900">
              Search exercises
            </label>
            <input
              id="exercise-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title or description"
              className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
            />
          </div>
          <CatalogFilter
            id="exercise-course"
            label="Course"
            value={course}
            onChange={setCourse}
            options={[
              { value: "all", label: "All Courses" },
              ...courses.map((item) => ({ value: item, label: item })),
            ]}
          />
          <CatalogFilter
            id="exercise-topic"
            label="Topic"
            value={topic}
            onChange={setTopic}
            options={[
              { value: "all", label: "All Topics" },
              ...topics.map((item) => ({ value: item, label: item })),
            ]}
          />
          <CatalogFilter
            id="exercise-difficulty"
            label="Difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={[
              { value: "all", label: "All Levels" },
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "advanced", label: "Advanced" },
            ]}
          />
          <CatalogFilter
            id="exercise-availability"
            label="Availability"
            value={availability}
            onChange={setAvailability}
            options={[
              { value: "all", label: "All Availability" },
              { value: "available", label: "Available" },
              { value: "locked", label: "Locked" },
              { value: "coming-soon", label: "Coming Soon" },
            ]}
          />
          <div className="flex items-end">
            <button type="button" onClick={reset} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
              Reset
            </button>
          </div>
        </div>
        <p className="mt-4 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "exercise" : "exercises"} found
        </p>
      </section>

      {filtered.length === 0 ? (
        <div className="mt-7 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-bold text-slate-950">No matching exercises</h2>
          <p className="mt-2 text-sm text-slate-600">Try a different search or reset the filters.</p>
          <button type="button" onClick={reset} className="mt-5 min-h-11 rounded-lg bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((exercise) => (
            <article key={exercise.id} className="flex min-h-72 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_-26px_rgba(23,63,44,.35)]">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold capitalize text-slate-600">{exercise.difficulty}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${exercise.availability === "available" ? "bg-green-50 text-green-800" : "bg-slate-100 text-slate-700"}`}>
                  {exercise.availability === "available" ? "Available" : exercise.availability === "locked" ? "Locked" : "Coming Soon"}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-950">{exercise.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{exercise.description}</p>
              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <dt className="text-slate-500">Course</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{exercise.courseTitle}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Time</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{exercise.estimatedMinutes} min</dd>
                </div>
              </dl>
              {exercise.availability === "available" ? (
                <Link href={`/exercises/${exercise.slug}`} className="mt-auto inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">
                  Open Exercise
                </Link>
              ) : (
                <button type="button" disabled className="mt-auto min-h-11 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-500">
                  {exercise.availability === "locked" ? "Locked" : "Coming Soon"}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
