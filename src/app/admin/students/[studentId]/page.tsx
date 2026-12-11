import { Suspense } from "react";
import { initialAdminStudents } from "@/data/admin-mock";
import { AdminStudentProfile } from "@/components/admin/students/AdminStudentProfile";

export const instant = false;

export function generateStaticParams() {
  return initialAdminStudents.map((student) => ({ studentId: student.id }));
}

export default async function AdminStudentProfilePage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-5 py-10">Loading student...</div>}>
      <AdminStudentProfileContent params={params} />
    </Suspense>
  );
}

async function AdminStudentProfileContent({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  return <AdminStudentProfile studentId={studentId} />;
}
