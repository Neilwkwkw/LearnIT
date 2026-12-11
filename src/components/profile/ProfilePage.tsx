"use client";

import { FormEvent, useState } from "react";
import { courseCatalogMock } from "@/data/course-catalog-mock";
import { mockStudent } from "@/data/dashboard-mock";
import type { AuthFieldErrors, StudentProfile } from "@/types";
import { AuthInput } from "@/components/auth/AuthInput";

const learningGoals = [
  "Build a strong programming foundation",
  "Prepare for ICT class",
  "Create small coding projects",
  "Improve problem-solving skills",
];

const courseOptions = courseCatalogMock.filter(
  (course) =>
    course.availability === "trial" || course.availability === "paid",
);

const learningLevels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export function ProfilePage() {
  const [profile, setProfile] = useState<StudentProfile>({ ...mockStudent });
  const [draft, setDraft] = useState<StudentProfile>({ ...mockStudent });
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [feedback, setFeedback] = useState("");

  const preferredCourseTitle =
    courseCatalogMock.find((course) => course.slug === profile.preferredCourse)
      ?.title ?? "Not selected";

  const startEditing = () => {
    setDraft({ ...profile });
    setErrors({});
    setFeedback("");
    setEditing(true);
  };

  const cancelEditing = () => {
    setDraft({ ...profile });
    setErrors({});
    setFeedback("");
    setEditing(false);
  };

  const submitProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthFieldErrors = {};

    if (!draft.name.trim()) {
      nextErrors.name = "Enter a display name.";
    }
    if (!draft.username.trim()) {
      nextErrors.username = "Enter a username.";
    } else if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(draft.username.trim())) {
      nextErrors.username =
        "Use 3-30 characters: letters, numbers, periods, underscores, or hyphens.";
    }
    if (!learningGoals.includes(draft.learningGoal)) {
      nextErrors.learningGoal = "Select a learning goal.";
    }
    if (
      !courseOptions.some((course) => course.slug === draft.preferredCourse)
    ) {
      nextErrors.preferredCourse = "Select an available course.";
    }
    if (
      draft.learningLevel !== "beginner" &&
      draft.learningLevel !== "intermediate" &&
      draft.learningLevel !== "advanced"
    ) {
      nextErrors.learningLevel = "Select a learning level.";
    }

    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    setProfile({
      ...draft,
      name: draft.name.trim(),
      username: draft.username.trim(),
    });
    setDraft({
      ...draft,
      name: draft.name.trim(),
      username: draft.username.trim(),
    });
    setEditing(false);
    setFeedback(
      "Profile updated in this preview. Changes are temporary and will reset when you refresh.",
    );
  };

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ST";

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
          Learning identity
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Student Profile
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          View and customize your learning information.
        </p>
        <p
          className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900"
          role="note"
        >
          Prototype profile — Changes are temporary and are not saved to a
          permanent account.
        </p>
      </header>

      {feedback ? (
        <p
          className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900"
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      ) : null}

      {editing ? (
        <form
          className="mt-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          onSubmit={submitProfile}
          noValidate
        >
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
            <div
              className="grid size-14 shrink-0 place-items-center rounded-full bg-green-700 text-lg font-bold text-white"
              aria-hidden="true"
            >
              {initials}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Edit profile
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Update your preview learning information.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <AuthInput
              id="profile-name"
              name="name"
              label="Display name"
              value={draft.name}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              error={errors.name}
              autoComplete="name"
              placeholder="Enter display name"
            />
            <AuthInput
              id="profile-username"
              name="username"
              label="Username"
              value={draft.username}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  username: event.target.value,
                }))
              }
              error={errors.username}
              hint="3-30 characters: letters, numbers, periods, underscores, or hyphens."
              autoComplete="username"
              placeholder="Enter username"
            />

            <div>
              <label
                htmlFor="profile-learning-goal"
                className="block text-sm font-semibold text-slate-900"
              >
                Learning goal
              </label>
              <select
                id="profile-learning-goal"
                name="learningGoal"
                value={draft.learningGoal}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    learningGoal: event.target.value,
                  }))
                }
                aria-invalid={Boolean(errors.learningGoal)}
                aria-describedby={
                  errors.learningGoal ? "profile-learning-goal-error" : undefined
                }
                className={`mt-2 min-h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-950 focus:outline-none focus:ring-2 focus:ring-green-100 ${
                  errors.learningGoal
                    ? "border-red-500 focus:border-red-600"
                    : "border-slate-300 focus:border-green-700"
                }`}
              >
                <option value="">Select a learning goal</option>
                {learningGoals.map((goal) => (
                  <option key={goal} value={goal}>
                    {goal}
                  </option>
                ))}
              </select>
              {errors.learningGoal ? (
                <p
                  id="profile-learning-goal-error"
                  className="mt-2 text-sm font-medium text-red-700"
                  role="alert"
                >
                  {errors.learningGoal}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="profile-preferred-course"
                className="block text-sm font-semibold text-slate-900"
              >
                Preferred programming course
              </label>
              <select
                id="profile-preferred-course"
                name="preferredCourse"
                value={draft.preferredCourse}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    preferredCourse: event.target.value,
                  }))
                }
                aria-invalid={Boolean(errors.preferredCourse)}
                aria-describedby={
                  errors.preferredCourse
                    ? "profile-preferred-course-error"
                    : undefined
                }
                className={`mt-2 min-h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-950 focus:outline-none focus:ring-2 focus:ring-green-100 ${
                  errors.preferredCourse
                    ? "border-red-500 focus:border-red-600"
                    : "border-slate-300 focus:border-green-700"
                }`}
              >
                <option value="">Select a course</option>
                {courseOptions.map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.title}
                  </option>
                ))}
              </select>
              {errors.preferredCourse ? (
                <p
                  id="profile-preferred-course-error"
                  className="mt-2 text-sm font-medium text-red-700"
                  role="alert"
                >
                  {errors.preferredCourse}
                </p>
              ) : null}
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-slate-900">
                Learning level
              </legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {learningLevels.map((level) => (
                  <label
                    key={level.value}
                    className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-slate-300 px-2 text-center text-sm font-semibold text-slate-700 has-[:checked]:border-green-700 has-[:checked]:bg-green-50 has-[:checked]:text-green-900 has-[:focus-within]:ring-2 has-[:focus-within]:ring-green-700"
                  >
                    <input
                      type="radio"
                      name="learningLevel"
                      value={level.value}
                      checked={draft.learningLevel === level.value}
                      onChange={() =>
                        setDraft((current) => ({
                          ...current,
                          learningLevel: level.value,
                        }))
                      }
                      className="sr-only"
                    />
                    {level.label}
                  </label>
                ))}
              </div>
              {errors.learningLevel ? (
                <p
                  className="mt-2 text-sm font-medium text-red-700"
                  role="alert"
                >
                  {errors.learningLevel}
                </p>
              ) : null}
            </fieldset>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <button
              type="submit"
              className="min-h-11 rounded-md bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              Save Profile
            </button>
            <button
              type="button"
              onClick={cancelEditing}
              className="min-h-11 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_280px]">
          <section
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            aria-labelledby="profile-details-heading"
          >
            <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5">
              <div
                className="grid size-16 shrink-0 place-items-center rounded-full bg-green-700 text-xl font-bold text-white"
                aria-hidden="true"
              >
                {initials}
              </div>
              <div className="min-w-0">
                <h2
                  id="profile-details-heading"
                  className="text-2xl font-bold text-slate-950"
                >
                  {profile.name}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  @{profile.username}
                </p>
              </div>
              <button
                type="button"
                onClick={startEditing}
                className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 sm:ml-auto"
              >
                Edit Profile
              </button>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Learning goal
                </dt>
                <dd className="mt-2 font-semibold leading-6 text-slate-900">
                  {profile.learningGoal}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Preferred course
                </dt>
                <dd className="mt-2 font-semibold leading-6 text-slate-900">
                  {preferredCourseTitle}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Learning level
                </dt>
                <dd className="mt-2 font-semibold capitalize text-slate-900">
                  {profile.learningLevel}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Learning status
                </dt>
                <dd className="mt-2 font-semibold leading-6 text-slate-900">
                  {profile.learningStatus}
                </dd>
              </div>
            </dl>
          </section>

          <aside
            className="h-fit rounded-xl border border-slate-200 bg-white p-5"
            aria-labelledby="account-info-heading"
          >
            <h2
              id="account-info-heading"
              className="text-lg font-bold text-slate-950"
            >
              Account Information
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-slate-500">Email address</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  Not available in this prototype
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Password</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  Managed outside this prototype
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Account status</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  Prototype display only
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
}
