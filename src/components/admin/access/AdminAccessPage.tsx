"use client";

import { useMemo, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";

export function AdminAccessPage() {
  const { activations, students } = useAdminState();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      activations.filter(
        (record) =>
          (status === "all" || record.status === status) &&
          (!query.trim() ||
            record.maskedIdentifier
              .toLowerCase()
              .includes(query.trim().toLowerCase()) ||
            record.studentId
              .toLowerCase()
              .includes(query.trim().toLowerCase())),
      ),
    [activations, query, status],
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

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Access Management"
        description="Demonstration trial and paid access records. No keys are generated or validated."
      />
      <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
        Prototype only — The project owner personally issues real ₱50 keys.
        This interface does not redeem keys or enforce access.
      </p>
      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Access overview statistics">
        {[
          { label: "Trial access", value: trialCount },
          { label: "Paid access", value: paidCount },
          { label: "Expired access", value: expiredCount },
          { label: "Mock students", value: students.length },
        ].map((stat) => (
          <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">{stat.value}</p>
          </article>
        ))}
      </section>

      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
        <div>
          <label htmlFor="activation-search" className="text-sm font-semibold">Search activation records</label>
          <input id="activation-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Student ID or masked identifier" className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="activation-status" className="text-sm font-semibold">Status</label>
          <select id="activation-status" value={status} onChange={(event) => setStatus(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="redeemed">Redeemed</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[840px] border-collapse text-left">
          <caption className="sr-only">Demonstration activation records</caption>
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {["Record", "Student", "Masked identifier", "Access", "Issued", "Status", "Expiration"].map((header) => (
                <th key={header} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((record) => {
              const student = students.find((item) => item.id === record.studentId);
              return (
                <tr key={record.id}>
                  <td className="px-4 py-4 text-sm font-semibold text-slate-900">{record.id}</td>
                  <td className="px-4 py-4"><p className="text-sm font-semibold text-slate-900">{student?.name ?? record.studentId}</p><p className="text-xs text-slate-500">{record.studentId}</p></td>
                  <td className="px-4 py-4 font-mono text-sm text-slate-700">{record.maskedIdentifier}</td>
                  <td className="px-4 py-4"><AdminStatusBadge label={record.accessType} tone={record.accessType === "paid" ? "green" : "slate"} /></td>
                  <td className="px-4 py-4 text-sm text-slate-700">{record.issuedDate}</td>
                  <td className="px-4 py-4"><AdminStatusBadge label={record.status} tone={record.status === "active" ? "green" : record.status === "expired" ? "amber" : "slate"} /></td>
                  <td className="px-4 py-4 text-sm text-slate-700">{record.expirationDate ?? "No expiration"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">No activation records match these filters.</div>
      ) : null}
    </div>
  );
}
