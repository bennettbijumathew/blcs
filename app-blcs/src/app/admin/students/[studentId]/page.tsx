export const dynamic = "force-dynamic";

import StudentDetailsClient from "./StudentDetailsClient";

interface GuardianOption {
  id: string;
  name: string;
}

interface PageProps {
  params: Promise<{ studentId: string }>;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

// fetch student
async function getStudentData(studentId: string) {
  const res = await fetch(`${apiLink}/admin/student/${studentId}`, { cache: "no-store" });
  if (!res.ok) return null;
  return await res.json();
}

// fetch all guardians for dropdown
async function getAllGuardiansForDropdown(): Promise<GuardianOption[]> {
  try {
    const res = await fetch(`${apiLink}/admin/student/guardians`, { cache: "no-store" });
    if (!res.ok) return [];
    const items = await res.json();
    return items.map((g: any) => ({ id: g.id, name: g.name || g.id }));
  } catch {
    return [];
  }
}

export default async function StudentDetailsPage({ params }: PageProps) {
  const { studentId } = await params;
  const [studentData, guardiansOptions] = await Promise.all([
    getStudentData(studentId),
    getAllGuardiansForDropdown(),
  ]);

  return (
    <StudentDetailsClient
      studentData={studentData}
      studentId={studentId}
      apiBase={apiLink}
      guardiansOptions={guardiansOptions}
    />
  );
}
