import Link from "next/link";
import type { CourseCatalogRecord } from "@/types";

const availabilityLabels = {
  trial: "Trial Access",
  paid: "Paid Access",
  "coming-soon": "Coming Soon",
  locked: "Access Restricted",
} as const;

const availabilityStyles = {
  trial: "bg-emerald-50 text-emerald-800",
  paid: "bg-green-50 text-green-800",
  "coming-soon": "bg-slate-100 text-slate-700",
  locked: "bg-amber-50 text-amber-900",
} as const;

export function CourseCard({ course }: { course: CourseCatalogRecord }) {
  const unavailable =
    course.availability === "coming-soon" || course.availability === "locked";

  return (
    <article className="flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_30px_-24px_rgba(23,63,44,.35)] transition-shadow hover:shadow-[0_16px_36px_-24px_rgba(23,63,44,.45)]">
      <div className="flex h-32 items-end justify-between bg-[#173f2c] p-5">
        <span className="text-3xl font-bold text-white" aria-hidden="true">
          {course.language.slice(0, 2).toUpperCase()}
        </span>
        <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">
          {course.language}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-600">
            {course.difficulty}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${availabilityStyles[course.availability]}`}
          >
            {availabilityLabels[course.availability]}
          </span>
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-950">{course.title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {course.description}
        </p>
        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-sm">
          <div>
            <dt className="text-slate-500">Lessons</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {course.lessonCount ?? "To be announced"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Duration</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {course.estimatedHours ? `${course.estimatedHours} hours` : "To be announced"}
            </dd>
          </div>
        </dl>
        {unavailable ? (
          <button
            type="button"
            disabled
            className="mt-5 min-h-11 w-full rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-500"
            title={
              course.availability === "coming-soon"
                ? "This course is not available yet"
                : "Prototype access restriction"
            }
          >
            {course.availability === "coming-soon" ? "Coming Soon" : "Access Restricted"}
          </button>
        ) : (
          <Link
            href={`/courses/${course.slug}`}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            View Course
          </Link>
        )}
      </div>
    </article>
  );
}
