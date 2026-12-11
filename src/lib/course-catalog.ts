import "server-only";

import type { CourseCatalogRecord } from "@/types";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import type { CourseRow } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type CourseCatalogError =
  | "missing-config"
  | "invalid-config"
  | "query-failed";

export type CourseCatalogResult =
  | { courses: CourseCatalogRecord[]; error: null }
  | { courses: null; error: CourseCatalogError };

type PublishedCourseRow = Pick<
  CourseRow,
  | "course_id"
  | "slug"
  | "title"
  | "description"
  | "category"
  | "language"
  | "difficulty"
  | "catalog_lesson_count"
  | "estimated_hours"
  | "availability"
  | "created_at"
  | "recommended_order"
>;

function mapCourse(row: PublishedCourseRow): CourseCatalogRecord {
  return {
    id: row.course_id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    language: row.language,
    difficulty: row.difficulty,
    lessonCount: row.catalog_lesson_count,
    estimatedHours: row.estimated_hours,
    availability: row.availability,
    createdAt: row.created_at,
    recommendedOrder: row.recommended_order,
  };
}

export async function getPublishedCourseCatalog(): Promise<CourseCatalogResult> {
  const configResult = getSupabasePublicConfig();
  if (!configResult.ok) {
    return {
      courses: null,
      error:
        configResult.reason === "missing" ? "missing-config" : "invalid-config",
    };
  }

  const supabase = await createSupabaseServerClient(configResult.config);
  const { data, error } = await supabase
    .from("courses")
    .select(
      "course_id, slug, title, description, category, language, difficulty, catalog_lesson_count, estimated_hours, availability, created_at, recommended_order",
    )
    .eq("publication_state", "published")
    .order("recommended_order", { ascending: true })
    .order("slug", { ascending: true });

  if (error) {
    console.error("Published course catalog query failed.", error.message);
    return { courses: null, error: "query-failed" };
  }

  return { courses: data.map(mapCourse), error: null };
}
