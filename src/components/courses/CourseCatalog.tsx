"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type {
  CourseCatalogRecord,
  CourseCategory,
  CourseDifficulty,
} from "@/types";
import { CourseCard } from "@/components/courses/CourseCard";

type CatalogError = "missing-config" | "invalid-config" | "query-failed";

const categoryLabels: Record<CourseCategory, string> = {
  "web-development": "Web Development",
  programming: "Programming Fundamentals",
  database: "Database Management",
  "development-tools": "Development Tools",
};

export function CourseCatalog({
  courses,
  error,
}: {
  courses: CourseCatalogRecord[];
  error: CatalogError | null;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | CourseCategory>("all");
  const [difficulty, setDifficulty] = useState<"all" | CourseDifficulty>("all");
  const [availability, setAvailability] =
    useState<"all" | "trial-paid" | "locked" | "coming-soon">("all");
  const [sort, setSort] = useState<"recommended" | "name" | "newest">("recommended");

  const filteredCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = courses.filter((course) => {
      const searchable = [
        course.title,
        course.language,
        course.description,
        categoryLabels[course.category],
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!normalizedQuery || searchable.includes(normalizedQuery)) &&
        (category === "all" || course.category === category) &&
        (difficulty === "all" || course.difficulty === difficulty) &&
        (availability === "all" ||
          (availability === "trial-paid" &&
            (course.availability === "trial" || course.availability === "paid")) ||
          (availability === "locked" && course.availability === "locked") ||
          (availability === "coming-soon" &&
            course.availability === "coming-soon"))
      );
    });

    if (sort === "name") {
      result.sort((left, right) => left.title.localeCompare(right.title));
    } else if (sort === "newest") {
      result.sort(
        (left, right) =>
          new Date(right.createdAt).getTime() -
          new Date(left.createdAt).getTime(),
      );
    } else {
      result.sort(
        (left, right) => left.recommendedOrder - right.recommendedOrder,
      );
    }

    return result;
  }, [availability, category, courses, difficulty, query, sort]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setDifficulty("all");
    setAvailability("all");
    setSort("recommended");
  };

  if (error) {
    const configurationError =
      error === "missing-config" || error === "invalid-config";
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6" role="alert">
          <h1 className="text-xl font-bold text-red-950">Unable to load courses</h1>
          <p className="mt-2 text-sm leading-6 text-red-800">
            {error === "missing-config"
              ? "The catalog is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to the environment, then redeploy."
              : error === "invalid-config"
                ? "The Supabase URL or publishable key is invalid. Check the Vercel environment variables and redeploy."
                : "The published course catalog could not be loaded. Please try again."}
          </p>
          {!configurationError ? (
            <button
              type="button"
              onClick={() => router.refresh()}
              className="mt-5 min-h-11 rounded-md border border-red-300 bg-white px-4 py-3 text-sm font-semibold text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
            >
              Retry
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
          Course Catalog
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Explore Courses
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Explore published programming course listings and catalog details.
        </p>
      </header>

      <section className="mt-7 rounded-lg border border-slate-200 bg-white p-4 sm:p-5" aria-label="Course search and filters">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_repeat(3,.7fr)_auto]">
          <div>
            <label htmlFor="course-search" className="block text-sm font-semibold text-slate-900">
              Search courses
            </label>
            <input
              id="course-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, language, or description"
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="course-category" className="block text-sm font-semibold text-slate-900">
              Category
            </label>
            <select
              id="course-category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as "all" | CourseCategory)
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Categories</option>
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="course-difficulty" className="block text-sm font-semibold text-slate-900">
              Difficulty
            </label>
            <select
              id="course-difficulty"
              value={difficulty}
              onChange={(event) =>
                setDifficulty(event.target.value as "all" | CourseDifficulty)
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label htmlFor="course-availability" className="block text-sm font-semibold text-slate-900">
              Catalog listing status
            </label>
            <select
              id="course-availability"
              value={availability}
              onChange={(event) =>
                setAvailability(
                  event.target.value as
                    | "all"
                    | "trial-paid"
                    | "locked"
                    | "coming-soon",
                )
              }
              className="mt-2 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Catalog Labels</option>
              <option value="trial-paid">Trial or Paid Listing</option>
              <option value="locked">Locked Listing</option>
              <option value="coming-soon">Coming Soon</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-11 w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              Reset
            </button>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-slate-700" aria-live="polite">
            {filteredCourses.length}{" "}
            {filteredCourses.length === 1 ? "course" : "courses"} found
          </p>
          <div>
            <label htmlFor="course-sort" className="sr-only">
              Sort courses
            </label>
            <select
              id="course-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as "recommended" | "name" | "newest")
              }
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 sm:w-auto focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="recommended">Recommended</option>
              <option value="name">Course Name (A–Z)</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </section>

      {courses.length === 0 ? (
        <div className="mt-7 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-bold text-slate-950">No published courses yet</h2>
          <p className="mt-2 text-sm text-slate-600">
            There are no published courses in the LearnIT catalog yet.
          </p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="mt-7 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-bold text-slate-950">No matching courses</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try a different search or reset the filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 min-h-11 rounded-md bg-blue-700 px-4 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Reset search and filters
          </button>
        </div>
      ) : (
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
