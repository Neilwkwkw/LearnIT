"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { courseCatalogMock } from "@/data/course-catalog-mock";

export function AdminStudentProfile({ studentId }: { studentId: string }) {
  const { students, activations, activities } = useAdminState();
  const student = students.find((item) => item.id === studentId);
  if (!student) notFound();

  const activation = activations.find(
    (record) => record.studentId === student.id,
  );
  const studentActivity = activities.filter((activity) =>
    activity.target.includes(student.id),
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title={student.name}
        description={`${student.id} · @${student.username} · Demonstration student profile`}
        action={
          <Link href="/admin/students" className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800">
            Back to Students
          </Link>
        }
      />
      <p className="mt-4 text-sm text-slate-600">
        Demonstration data only — this page does not represent a real account or activity record.
      </p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_280px]">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-bold text-slate-950">Student Information</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs text-slate-500">Email</dt><dd className="mt-1 font-semibold text-slate-900">{student.email}</dd></div>
            <div><dt className="text-xs text-slate-500">Enrollment date</dt><dd className="mt-1 font-semibold text-slate-900">{student.enrollmentDate}</dd></div>
            <div><dt className="text-xs text-slate-500">Account status</dt><dd className="mt-2"><AdminStatusBadge label={student.accountStatus} tone={student.accountStatus === "active" ? "green" : "slate"} /></dd></div>
            <div><dt className="text-xs text-slate-500">Access status</dt><dd className="mt-2"><AdminStatusBadge label={student.accessStatus} tone={student.accessStatus === "paid" ? "green" : "slate"} /></dd></div>
          </dl>
        </section>
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-950">Access</h2>
          {activation ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-slate-500">Record</dt><dd className="mt-1 font-semibold">{activation.id}</dd></div>
              <div><dt className="text-slate-500">Masked identifier</dt><dd className="mt-1 font-semibold">{activation.maskedIdentifier}</dd></div>
              <div><dt className="text-slate-500">Expiration</dt><dd className="mt-1 font-semibold">{activation.expirationDate ?? "Not applicable"}</dd></div>
            </dl>
          ) : (
            <p className="mt-3 text-sm text-slate-600">No demonstration activation record.</p>
          )}
        </aside>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-slate-950">Enrolled Courses</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {student.enrolledCourseSlugs.map((slug) => {
            const course = courseCatalogMock.find((item) => item.slug === slug);
            const progress = student.demonstrationProgress[slug] ?? 0;
            if (!course) return null;
            return (
              <article key={slug} className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">Demonstration progress</p>
                <h3 className="mt-2 font-bold text-slate-950">{course.title}</h3>
                <div className="mt-4 flex justify-between text-sm"><span className="text-slate-500">Sample progress</span><span className="font-bold">{progress}%</span></div>
                <div className="mt-2 h-2 rounded-full bg-slate-100" role="progressbar" aria-label={`Demonstration progress for ${course.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                  <div className="h-full rounded-full bg-green-700" style={{ width: `${progress}%` }} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Mock Quiz Performance</h2>
          <div className="mt-4 space-y-3">
            {Object.entries(student.mockQuizScores).map(([quizSlug, score]) => (
              <article key={quizSlug} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-800">{quizSlug}</span>
                <span className="font-bold text-slate-950">{score}%</span>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-950">Relevant Demo Activity</h2>
          <div className="mt-4 space-y-3">
            {studentActivity.length ? studentActivity.map((activity) => (
              <article key={activity.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-bold text-slate-900">{activity.action}</p>
                <p className="mt-1 text-xs text-slate-500">{activity.date}</p>
              </article>
            )) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-600">No demonstration activity linked to this student.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
