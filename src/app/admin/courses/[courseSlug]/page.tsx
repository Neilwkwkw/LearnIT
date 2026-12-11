import { Suspense } from "react";
import { AdminCourseDetail } from "@/components/admin/courses/AdminCourseDetail";

export const instant = false;

export default async function AdminCourseDetailPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-10">Loading course...</div>}>
      <AdminCourseDetailContent params={params} />
    </Suspense>
  );
}

async function AdminCourseDetailContent({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  return <AdminCourseDetail courseSlug={courseSlug} />;
}
