import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceholderState } from "@/components/dashboard/PlaceholderState";
import { ProgressPage } from "@/components/progress/ProgressPage";
import { ProfilePage } from "@/components/profile/ProfilePage";

export const supportedDashboardSections = [
  "my-courses",
  "explore-courses",
  "practice",
  "coding-playground",
  "progress",
  "achievements",
  "profile",
  "settings",
  "introduction-to-java",
  "html-css",
  "python",
  "daily-challenge",
  "java",
] as const;

export function generateStaticParams() {
  return supportedDashboardSections.map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const title = section.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
  return { title: `${title} | LearnIT` };
}

export default async function DashboardPlaceholderPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!supportedDashboardSections.includes(section as (typeof supportedDashboardSections)[number])) {
    notFound();
  }
  if (section === "progress") {
    return <ProgressPage />;
  }
  if (section === "profile") {
    return <ProfilePage />;
  }
  const title = section.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
  return <PlaceholderState title={title} />;
}
