import type {
  CourseAvailability,
  CourseCategory,
  CourseDifficulty,
} from "@/types";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type CourseRow = {
  course_id: string;
  slug: string;
  title: string;
  description: string;
  outcome: string | null;
  category: CourseCategory;
  language: string;
  difficulty: CourseDifficulty;
  availability: CourseAvailability;
  marketing_status: "prototype" | "planned" | null;
  introduction: string;
  objectives: Json;
  catalog_lesson_count: number | null;
  estimated_hours: number | null;
  estimated_duration: string | null;
  recommended_order: number;
  publication_state: "draft" | "published";
  created_at: string;
  updated_at: string;
};

type CourseInsert = {
  course_id?: string;
  slug: string;
  title: string;
  description: string;
  outcome?: string | null;
  category: CourseCategory;
  language: string;
  difficulty: CourseDifficulty;
  availability?: CourseAvailability;
  marketing_status?: "prototype" | "planned" | null;
  introduction?: string;
  objectives?: Json;
  catalog_lesson_count?: number | null;
  estimated_hours?: number | null;
  estimated_duration?: string | null;
  recommended_order?: number;
  publication_state?: "draft" | "published";
  created_at?: string;
  updated_at?: string;
};

type CourseUpdate = Partial<CourseInsert>;

export type Database = {
  public: {
    Tables: {
      courses: {
        Row: CourseRow;
        Insert: CourseInsert;
        Update: CourseUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
