import type { Metadata } from "next";
import { CourseCatalog } from "@/components/courses/CourseCatalog";

export const metadata: Metadata = {
  title: "Explore Courses | LearnIT",
  description:
    "Browse prototype programming courses and course availability in LearnIT.",
};

export default function CoursesPage() {
  return <CourseCatalog />;
}
