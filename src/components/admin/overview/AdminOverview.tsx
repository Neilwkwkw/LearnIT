"use client";

import Link from "next/link";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { adminNavigation } from "@/components/admin/AdminNavigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";

export function AdminOverview() {
  const { students, courses, learningCourses, activations, activities } =
    useAdminState();

  const totalLessons = learningCourses.reduce(
    (total, course) =>
      total +
      course.modules.reduce(
        (moduleTotal, module) => moduleTotal + module.lessons.length,
        0,
      ),
    0,
  );
  const trialCount = activations.filter(
    (record) => record.accessType === "trial",
  ).length;
  const paidCount = activations.filter(
    (record) => record.accessType === "paid",
  ).length;
  const expiredCount = activations.filter(
    (record) => record.status === "expired",
  ).length;

  const statistics = [
    { label: "Mock students", value: students.length },
    { label: "Courses", value: courses.length },
    { label: "Lessons", value: totalLessons },
    { label: "Trial access", value: trialCount },
    { label: "Paid access", value: paidCount },
    { label: "Expired access", value: expiredCount },
  ];
  const accessData = [
    { label: "Trial", value: trialCount, color: "bg-green-700" },
    { label: "Paid", value: paidCount, color: "bg-slate-700" },
    { label: "Expired", value: expiredCount, color: "bg-amber-600" },
  ];
  const accessMax = Math.max(...accessData.map((item) => item.value), 1);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Admin Overview"
        description="Demonstration administration metrics and quick access to LearnIT management areas."
      />
      <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
        Prototype demo — Owner and Admin capabilities are represented only in
        the interface. No authentication or real analytics are active.
      </p>

      <section className="mt-6" aria-label="Admin overview statistics">
        <h2 className="sr-only">Administration statistics</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
          {statistics.map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-950">
                {stat.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-bold text-slate-950">
            Access Status Distribution
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Demonstration activation records
          </p>
          <div
            className="mt-5 space-y-4"
            role="img"
            aria-label={`Access status distribution: ${accessData
              .map((item) => `${item.label} ${item.value}`)
              .join(", ")}`}
          >
            {accessData.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-950">
                    {item.value}
                  </span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${(item.value / accessMax) * 100}%` }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Sample administrative records
              </p>
            </div>
            <Link
              href="/admin/activity"
              className="text-sm font-semibold text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {activities.slice(0, 4).map((activity) => (
              <article
                key={activity.id}
                className="rounded-lg border border-slate-100 p-3"
              >
                <p className="text-sm font-bold text-slate-900">
                  {activity.action}: {activity.target}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {activity.administrator} · {activity.date.replace("T", " ")}
                </p>
              </article>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 pb-8" aria-labelledby="quick-navigation-heading">
        <h2
          id="quick-navigation-heading"
          className="text-xl font-bold text-slate-950"
        >
          Quick Navigation
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {adminNavigation.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-16 rounded-xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-900 hover:border-green-300 hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
