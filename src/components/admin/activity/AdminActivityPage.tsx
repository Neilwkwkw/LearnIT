"use client";

import { useMemo, useState } from "react";
import { useAdminState } from "@/components/admin/AdminStateProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";

type Preset = "today" | "7d" | "30d" | "all";

export function AdminActivityPage() {
  const { activities } = useAdminState();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [administrator, setAdministrator] = useState("all");
  const [preset, setPreset] = useState<Preset>("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dateError, setDateError] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const invalidRange =
      Boolean(startDate && endDate && endDate < startDate);
    return activities.filter((activity) => {
      const date = new Date(activity.date);
      const text = `${activity.action} ${activity.target} ${activity.details}`
        .toLowerCase();
      let presetMatch = true;
      if (preset === "today") {
        presetMatch = date.toISOString().slice(0, 10) === "2026-12-11";
      } else if (preset === "7d") {
        presetMatch = date >= new Date("2026-12-04T00:00:00");
      } else if (preset === "30d") {
        presetMatch = date >= new Date("2026-11-11T00:00:00");
      }
      const startMatch =
        !startDate || date >= new Date(`${startDate}T00:00:00`);
      const endMatch = !endDate || date <= new Date(`${endDate}T23:59:59`);
      return (
        !invalidRange &&
        (!normalized || text.includes(normalized)) &&
        (type === "all" || activity.type === type) &&
        (administrator === "all" ||
          activity.administrator === administrator) &&
        presetMatch &&
        startMatch &&
        endMatch
      );
    });
  }, [activities, query, type, administrator, preset, startDate, endDate]);

  const clearDates = () => {
    setPreset("all");
    setStartDate("");
    setEndDate("");
    setDateError("");
  };

  const updateEndDate = (value: string) => {
    setEndDate(value);
    if (startDate && value && value < startDate) {
      setDateError("End date cannot be earlier than start date.");
    } else {
      setDateError("");
    }
  };

  const updateStartDate = (value: string) => {
    setStartDate(value);
    if (endDate && value && endDate < value) {
      setDateError("End date cannot be earlier than start date.");
    } else {
      setDateError("");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Administrative Activity"
        description="Search demonstration activity records and filter by type, administrator, or date."
      />
      <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <label htmlFor="activity-search" className="text-sm font-semibold">Search activity</label>
          <input id="activity-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="activity-type" className="text-sm font-semibold">Activity type</label>
          <select id="activity-type" value={type} onChange={(event) => setType(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All types</option>
            <option value="course">Course</option>
            <option value="lesson">Lesson</option>
            <option value="exercise">Exercise</option>
            <option value="quiz">Quiz</option>
            <option value="student">Student</option>
            <option value="access">Access</option>
          </select>
        </div>
        <div>
          <label htmlFor="activity-admin" className="text-sm font-semibold">Administrator</label>
          <select id="activity-admin" value={administrator} onChange={(event) => setAdministrator(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="all">All administrators</option>
            <option value="Owner">Owner</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div>
          <label htmlFor="activity-preset" className="text-sm font-semibold">Date preset</label>
          <select id="activity-preset" value={preset} onChange={(event) => setPreset(event.target.value as Preset)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3">
            <option value="today">Today</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="all">All time</option>
          </select>
        </div>
        <div>
          <label htmlFor="activity-start" className="text-sm font-semibold">Start date</label>
          <input id="activity-start" type="date" value={startDate} onChange={(event) => updateStartDate(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div>
          <label htmlFor="activity-end" className="text-sm font-semibold">End date</label>
          <input id="activity-end" type="date" value={endDate} onChange={(event) => updateEndDate(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3" />
        </div>
        <div className="flex items-end">
          <button type="button" onClick={clearDates} className="min-h-11 w-full rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-800">
            Clear dates
          </button>
        </div>
      </div>
      {dateError ? <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{dateError}</p> : null}

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <caption className="sr-only">Demonstration administrative activity</caption>
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>{["Activity", "Type", "Administrator", "Date", "Details"].map((header) => <th key={header} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">{header}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((activity) => (
              <tr key={activity.id}>
                <td className="px-4 py-4"><p className="text-sm font-bold text-slate-900">{activity.action}</p><p className="text-xs text-slate-500">{activity.target}</p></td>
                <td className="px-4 py-4"><AdminStatusBadge label={activity.type} tone="slate" /></td>
                <td className="px-4 py-4 text-sm text-slate-700">{activity.administrator}</td>
                <td className="px-4 py-4 text-sm text-slate-700">{activity.date.replace("T", " ")}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{activity.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">No activity matches these filters.</div>
      ) : null}
    </div>
  );
}
