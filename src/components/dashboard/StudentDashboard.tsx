"use client";

import Link from "next/link";
import { useState } from "react";
import { AccessDashboard } from "@/components/dashboard/AccessDashboard";
import { EmptyState, ErrorState, LoadingState } from "@/components/dashboard/PrototypeState";
import {
  continueLearning,
  courseProgress,
  dailyChallenge,
  enrolledCourses,
  learningStats,
  mockDashboardDate,
  mockDashboardDateLabel,
  mockStudent,
  quizResults,
  recentActivities,
  weeklyLearning,
} from "@/data/dashboard-mock";

export function StudentDashboard() {
  type MockDashboardState =
    | "ready"
    | "loading"
    | "empty-courses"
    | "empty-activities"
    | "empty-quizzes"
    | "empty-weekly"
    | "error";

  const [dataState, setDataState] = useState<MockDashboardState>("ready");

  const stateSelector = (
    <div className="mb-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Development mock UI states
      </p>
      <div className="mt-2 flex flex-wrap gap-2" aria-label="Select mock dashboard state">
        {(
          [
            ["ready", "Ready"],
            ["loading", "Loading"],
            ["empty-courses", "Empty courses"],
            ["empty-activities", "Empty activities"],
            ["empty-quizzes", "Empty quizzes"],
            ["empty-weekly", "Empty weekly"],
            ["error", "Error"],
          ] as const
        ).map(([state, label]) => (
          <button
            key={state}
            type="button"
            aria-pressed={dataState === state}
            className={`min-h-10 rounded-md border px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              dataState === state
                ? "border-blue-700 bg-blue-700 text-white"
                : "border-slate-300 bg-white text-slate-700"
            }`}
            onClick={() => setDataState(state)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );

  if (dataState === "loading") {
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        {stateSelector}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <LoadingState label="Loading learning overview" />
          <LoadingState label="Loading enrolled courses" />
          <LoadingState label="Loading activities" />
          <LoadingState label="Loading quiz performance" />
        </div>
      </div>
    );
  }

  if (dataState === "error") {
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        {stateSelector}
        <ErrorState
          action={
            <button
              type="button"
              className="min-h-11 rounded-md border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
              onClick={() => setDataState("ready")}
            >
              Return to ready state
            </button>
          }
        />
      </div>
    );
  }

  const today = mockDashboardDate;
  const coursesToRender = dataState === "empty-courses" ? [] : enrolledCourses;
  const activitiesToRender = dataState === "empty-activities" ? [] : recentActivities;
  const quizToRender = dataState === "empty-quizzes" ? [] : quizResults;
  const weeklyToRender = dataState === "empty-weekly" ? [] : weeklyLearning;

  const averageQuiz =
    quizToRender.length === 0
      ? 0
      : Math.round((quizToRender.reduce((total, quiz) => total + quiz.score, 0) / quizToRender.length) * 10) / 10;
  const weeklyTotal = weeklyToRender.reduce((total, day) => total + day.minutes, 0);
  const maxMinutes = weeklyToRender.length === 0 ? 1 : Math.max(...weeklyToRender.map((day) => day.minutes));

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      {stateSelector}
      <section className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-28px_rgba(23,63,44,.42)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-700">{today}</p>
          <p className="mt-1 text-xs text-slate-500">{mockDashboardDateLabel}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Welcome back, {mockStudent.name}
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{mockStudent.learningStatus}</p>
        </div>
        <Link
          href="/dashboard/practice"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        >
          Practice Now
        </Link>
      </section>

      <section className="mt-5" aria-label="Learning overview">
        <h2 className="sr-only">Learning overview</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {learningStats.map((stat) => (
            <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_-24px_rgba(23,63,44,.38)] sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold text-slate-950">{stat.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Continue Learning</h2>
          <article className="mt-3 rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-blue-700">{continueLearning.courseTitle}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{continueLearning.description}</p>
            <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Module</dt>
                <dd className="mt-1 font-semibold text-slate-900">{continueLearning.module}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Current lesson</dt>
                <dd className="mt-1 font-semibold text-slate-900">{continueLearning.lesson}</dd>
              </div>
            </dl>
            <div className="mt-5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Course progress</span>
                <span className="font-bold text-slate-900">{continueLearning.progress}%</span>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Java course progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={continueLearning.progress}
              >
                <div className="h-full rounded-full bg-blue-700" style={{ width: `${continueLearning.progress}%` }} />
              </div>
            </div>
            <Link
              href="/dashboard/introduction-to-java"
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Continue Learning
            </Link>
          </article>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-950">Access Status</h2>
          <div className="mt-3 [&_[aria-label='Mock access scenario']]:mt-0">
            <AccessDashboard compact />
          </div>
        </div>
      </section>

      <section className="mt-8" aria-labelledby="my-courses-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="my-courses-heading" className="text-xl font-bold text-slate-950">My Courses</h2>
          <Link href="/dashboard/my-courses" className="text-sm font-semibold text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
            View all
          </Link>
        </div>
        {coursesToRender.length === 0 ? (
          <div className="mt-3">
            <EmptyState
              title="No enrolled courses"
              description="There are no enrolled courses in this mock state."
              action={
                <Link
                  href="/dashboard/explore-courses"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  Explore Courses
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {coursesToRender.map((course) => (
              <article key={course.id} className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">{course.difficulty}</p>
                <h3 className="mt-2 font-bold text-slate-950">{course.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>
                <p className="mt-4 text-sm text-slate-500">
                  {course.completedLessons} of {course.totalLessons} lessons
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`${course.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={course.progress}>
                  <div className="h-full bg-blue-700" style={{ width: `${course.progress}%` }} />
                </div>
                <Link href={`/dashboard/${course.id}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
                  Continue
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Course Progress</h2>
          <div className="mt-3 space-y-3">
            {courseProgress.map((course) => (
              <article key={course.courseName} className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-slate-950">{course.courseName}</h3>
                  <span className="text-sm font-bold text-blue-700">{course.completion}%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-100" role="progressbar" aria-label={`${course.courseName} completion`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={course.completion}>
                  <div className="h-full rounded-full bg-blue-700" style={{ width: `${course.completion}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  {course.completedLessons} completed · {course.remainingLessons} remaining
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-950">Recent Activities</h2>
          {activitiesToRender.length === 0 ? (
            <div className="mt-3">
              <EmptyState title="No recent activities" description="Prototype activity data is currently empty." />
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {activitiesToRender.map((activity) => (
                <article key={`${activity.description}-${activity.relativeTime}`} className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="font-semibold text-slate-950">{activity.description}</p>
                  <p className="mt-1 text-sm text-slate-600">{activity.courseName}</p>
                  <p className="mt-2 text-xs text-slate-500">{activity.relativeTime} · Prototype activity</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Quiz Performance</h2>
          {quizToRender.length === 0 ? (
            <div className="mt-3"><EmptyState title="No quiz results" description="No prototype quiz scores are available." /></div>
          ) : (
            <article className="mt-3 rounded-lg border border-slate-200 bg-white p-5">
              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm text-slate-500">Average score</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">{averageQuiz}%</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Completed quizzes</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">{quizToRender.length}</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {quizToRender.map((quiz) => (
                  <div key={quiz.title} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-slate-700">{quiz.title}</span>
                    <span className="font-bold text-slate-950">{quiz.score}%</span>
                  </div>
                ))}
              </div>
            </article>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-950">Daily Coding Challenge</h2>
          <article className="mt-3 rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">{dailyChallenge.difficulty} · {dailyChallenge.estimatedTime}</p>
            <h3 className="mt-2 text-lg font-bold text-slate-950">{dailyChallenge.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{dailyChallenge.description}</p>
            <Link href="/dashboard/daily-challenge" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
              Start Challenge
            </Link>
          </article>
        </div>
      </section>

      <section className="mt-8 pb-8" aria-labelledby="weekly-heading">
        <h2 id="weekly-heading" className="text-xl font-bold text-slate-950">Weekly Learning Statistics</h2>
        {weeklyToRender.length === 0 ? (
          <div className="mt-3"><EmptyState title="No weekly learning data" description="No prototype learning durations are available." /></div>
        ) : (
          <article className="mt-3 rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-600">
              Weekly total: <strong className="text-slate-950">{Math.floor(weeklyTotal / 60)}h {weeklyTotal % 60}m</strong>
            </p>
            <div className="mt-5 flex h-48 items-end gap-2 sm:gap-4" role="img" aria-label={`Weekly learning totals ${Math.floor(weeklyTotal / 60)} hours ${weeklyTotal % 60} minutes`}>
              {weeklyToRender.map((day) => (
                <div key={day.day} className="flex h-full flex-1 flex-col justify-end text-center">
                  <span className="mb-2 text-xs font-semibold text-slate-700">{day.minutes}m</span>
                  <div className="rounded-t bg-blue-700" style={{ height: `${(day.minutes / maxMinutes) * 100}%` }} aria-hidden="true" />
                  <span className="mt-2 text-xs font-semibold text-slate-500">{day.day}</span>
                </div>
              ))}
            </div>
          </article>
        )}
      </section>
    </div>
  );
}
