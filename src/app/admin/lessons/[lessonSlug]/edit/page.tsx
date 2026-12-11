import { Suspense } from "react";
import { AdminLessonEditor } from "@/components/admin/lessons/AdminLessonEditor";

export const instant = false;

export default async function AdminLessonEditPage({
  params,
}: {
  params: Promise<{ lessonSlug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-5 py-10">Loading lesson editor...</div>}>
      <AdminLessonEditorContent params={params} />
    </Suspense>
  );
}

async function AdminLessonEditorContent({
  params,
}: {
  params: Promise<{ lessonSlug: string }>;
}) {
  const { lessonSlug } = await params;
  return <AdminLessonEditor lessonSlug={lessonSlug} />;
}
