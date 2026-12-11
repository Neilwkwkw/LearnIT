import { Suspense } from "react";
import { AdminCourseEditor } from "@/components/admin/courses/AdminCourseEditor";

export const instant = false;

export default async function AdminCourseEditPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-5 py-10">Loading editor...</div>}>
      <AdminCourseEditorContent params={params} />
    </Suspense>
  );
}

async function AdminCourseEditorContent({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  return <AdminCourseEditor courseSlug={courseSlug} />;
}
