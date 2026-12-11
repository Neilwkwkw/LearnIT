"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";

export function AdminStudentList() {
  const { students } = useAdminState();
  const [query, setQuery] = useState("");
  const [access, setAccess] = useState("all");
  const [account, setAccount] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return students.filter(
      (student) =>
        (!normalized ||
          student.name.toLowerCase().includes(normalized) ||
          student.username.toLowerCase().includes(normalized) ||
          student.email.toLowerCase().includes(normalized) ||
          student.id.toLowerCase().includes(normalized)) &&
        (access === "all" || student.accessStatus === access) &&
        (account === "all" || student.accountStatus === account),
    );
  }, [students, query, access, account]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Students"
        description="Demonstration student directory. These records are not real users."
      />
      <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
        Demonstration data — Search, profile, progress, and access details are
        sample values only.
      </p>
      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <div>
          <label htmlFor="student-search" className="text-sm font-semibold">Search students</label>
          <input id="student-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, username, email, or ID" className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="student-access" className="text-sm font-semibold">Access status</label>
          <select id="student-access" value={access} onChange={(event) => setAccess(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All access</option>
            <option value="trial">Trial</option>
            <option value="paid">Paid</option>
            <option value="expired">Expired</option>
          </select>
        </div>
        <div>
          <label htmlFor="student-account" className="text-sm font-semibold">Account status</label>
          <select id="student-account" value={account} onChange={(event) => setAccount(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All accounts</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="expired">Expired</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-700" aria-live="polite">
        {filtered.length} of {students.length} students
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((student) => (
          <article key={student.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">{student.id}</p>
                <h2 className="mt-1 text-lg font-bold text-slate-950">{student.name}</h2>
              </div>
              <div className="grid size-11 shrink-0 place-items-center rounded-full bg-green-700 text-sm font-bold text-white" aria-hidden="true">
                {student.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-600">@{student.username}</p>
            <p className="mt-1 break-all text-sm text-slate-600">{student.email}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <AdminStatusBadge label={student.accountStatus} tone={student.accountStatus === "active" ? "green" : "slate"} />
              <AdminStatusBadge label={student.accessStatus} tone={student.accessStatus === "paid" ? "green" : student.accessStatus === "expired" ? "amber" : "slate"} />
            </div>
            <p className="mt-4 text-sm text-slate-500">{student.enrolledCourseSlugs.length} enrolled courses</p>
            <Link href={`/admin/students/${student.id}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-900">
              View Profile
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
