"use client";

import Link from "next/link";
import { useState } from "react";
import { courseCatalogMock } from "@/data/course-catalog-mock";
import { courseLearningMock } from "@/data/course-learning-mock";
import { demonstrationCourseProgress } from "@/data/progress-mock";
import {
  quizResults,
  recentActivities,
  weeklyLearning,
} from "@/data/dashboard-mock";
import { EmptyState } from "@/components/dashboard/PrototypeState";
import { flattenCourseLessons } from "@/lib/course-learning";

type ActivityPreview = "sample" | "empty";

export function ProgressPage() {
  const [activityPreview, setActivityPreview] =
    useState<ActivityPreview>("sample");

  const availableCourses = courseCatalogMock.filter(
    (course) =>
      course.availability === "trial" || course.availability === "paid",
  );
  const coursesInProgress = availableCourses.filter(
    (course) =>
      course.slug in demonstrationCourseProgress &&
      demonstrationCourseProgress[course.slug] > 0,
  );
  const averageQuiz =
    quizResults.length === 0
      ? 0
      : Math.round(
          (quizResults.reduce((total, quiz) => total + quiz.score, 0) /
            quizResults.length) *
            10,
        ) / 10;
  const weeklyTotal = weeklyLearning.reduce(
    (total, day) => total + day.minutes,
    0,
  );
  const maxWeeklyMinutes =
    weeklyLearning.length === 0
      ? 1
      : Math.max(...weeklyLearning.map((day) => day.minutes));

  const statistics = [
    {
      label: "Available courses",
      value: String(availableCourses.length),
      detail: "From course catalog",
    },
    {
      label: "Sample course progress",
      value: String(coursesInProgress.length),
      detail: "Demonstration values",
    },
    {
      label: "Sample quiz average",
      value: `${averageQuiz}%`,
      detail: "Existing mock scores",
    },
    {
      label: "Sample weekly activity",
      value: `${Math.floor(weeklyTotal / 60)}h ${weeklyTotal % 60}m`,
      detail: "Demonstration activity",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
          Learning overview
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Your Learning Progress
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Review your learning overview and explore progress across courses.
        </p>
        <p
          className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900"
          role="note"
        >
          Demonstration data — These statistics and percentages are sample values
          and do not represent actual learning activity.
        </p>
      </header>

      <div
        className="mt-5 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3"
        aria-label="Activity preview state"
      >
        <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-500">
          Preview activity state
        </span>
        {(
          [
            ["sample", "Sample activity"],
            ["empty", "Empty state"],
          ] as const
        ).map(([state, label]) => (
          <button
            key={state}
            type="button"
            aria-pressed={activityPreview === state}
            onClick={() => setActivityPreview(state)}
            className={`min-h-10 rounded-md border px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
              activityPreview === state
                ? "border-green-700 bg-green-700 text-white"
                : "border-slate-300 bg-white text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="mt-5" aria-label="Learning overview statistics">
        <h2 className="sr-only">Learning overview statistics</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {statistics.map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-950">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="course-progress-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">
              Demonstration
            </p>
            <h2
              id="course-progress-heading"
              className="mt-1 text-xl font-bold text-slate-950"
            >
              Course Progress
            </h2>
          </div>
          <Link
            href="/courses"
            className="min-h-11 rounded-md text-sm font-semibold leading-[44px] text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
          >
            Explore courses
          </Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {coursesInProgress.map((course) => {
            const progress = demonstrationCourseProgress[course.slug];
            const learningCourse = courseLearningMock.find(
              (item) => item.slug === course.slug,
            );
            const lessonCount = learningCourse
              ? flattenCourseLessons(learningCourse).length
              : course.lessonCount ?? 0;

            return (
              <article
                key={course.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  {course.language} · Demonstration
                </p>
                <h3 className="mt-2 font-bold text-slate-950">{course.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                  {course.description}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <dt className="text-xs text-slate-500">Curriculum</dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {lessonCount} lessons
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Sample progress</dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {progress}%
                    </dd>
                  </div>
                </dl>
                <div
                  className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-label={`Demonstration progress for ${course.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-green-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  View Course
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">
            Demonstration
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-950">
            Quiz Performance
          </h2>
          <article className="mt-3 rounded-xl border border-slate-200 bg-white p-5">
            <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm text-slate-500">Sample average</p>
                <p className="mt-1 text-2xl font-bold text-slate-950">
                  {averageQuiz}%
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Mock quiz entries</p>
                <p className="mt-1 text-2xl font-bold text-slate-950">
                  {quizResults.length}
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {quizResults.map((quiz) => (
                <div
                  key={quiz.title}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-slate-700">{quiz.title}</span>
                  <span className="font-bold text-slate-950">{quiz.score}%</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              These mock entries are not connected to the transient quiz attempt registry.
            </p>
          </article>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">
            Demonstration
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-950">
            Weekly Activity
          </h2>
          <article className="mt-3 rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-600">
              Sample weekly total:{" "}
              <strong className="text-slate-950">
                {Math.floor(weeklyTotal / 60)}h {weeklyTotal % 60}m
              </strong>
            </p>
            <div
              className="mt-5 flex h-48 items-end gap-2 sm:gap-4"
              role="img"
              aria-label={`Demonstration weekly learning totals: ${Math.floor(weeklyTotal / 60)} hours ${weeklyTotal % 60} minutes`}
            >
              {weeklyLearning.map((day) => (
                <div
                  key={day.day}
                  className="flex h-full flex-1 flex-col justify-end text-center"
                >
                  <span className="mb-2 text-xs font-semibold text-slate-700">
                    {day.minutes}m
                  </span>
                  <div
                    className="rounded-t bg-green-700"
                    style={{
                      height: `${(day.minutes / maxWeeklyMinutes) * 100}%`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="mt-2 text-xs font-semibold text-slate-500">
                    {day.day}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="mt-8 pb-8" aria-labelledby="recent-activity-heading">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">
          Demonstration
        </p>
        <h2
          id="recent-activity-heading"
          className="mt-1 text-xl font-bold text-slate-950"
        >
          Sample Recent Activity
        </h2>
        {activityPreview === "empty" ? (
          <div className="mt-3">
            <EmptyState
              title="No learning activity yet"
              description="Learning activity will appear here in a future integrated experience."
              action={
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  Explore Courses
                </Link>
              }
            />
          </div>
        ) : recentActivities.length === 0 ? (
          <div className="mt-3">
            <EmptyState
              title="No learning activity yet"
              description="Learning activity will appear here in a future integrated experience."
              action={
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
              >
                  Explore Courses
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {recentActivities.map((activity) => (
              <article
                key={`${activity.description}-${activity.relativeTime}`}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="font-semibold text-slate-950">
                  {activity.description}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {activity.courseName}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {activity.relativeTime} · Sample activity
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
