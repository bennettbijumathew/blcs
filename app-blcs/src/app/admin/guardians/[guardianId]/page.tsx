export const dynamic = "force-dynamic";

import GuardianDetailsClient from "./GuardianDetailsClient";

// Types
interface StudentRelation {
  METADATA: string; // e.g. "Student::1"
}

interface GuardianDetails {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
}

interface StudentDetails {
  id: string;
  name: string;
  conditions: Condition[];
  incidents: Incident[];
}

interface Condition {
  conditions: string;
  planOfAction?: string;
}

interface Incident {
  incidentType?: string;
}

interface GuardianData {
  details?: GuardianDetails;
  students?: StudentRelation[];
  studentsWithDetails?: StudentDetails[];
}

interface PageProps {
  params: Promise<{ guardianId: string }>;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

/* Fetch full guardian data */
async function getGuardianData(guardianId: string): Promise<GuardianData | null> {
  try {
    const response = await fetch(`${apiLink}/admin/guardian/${guardianId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch guardian: ${response.status}`);
      return null;
    }

    const data: GuardianData = await response.json();

    if (!data.students) return data;

    // Fetch details for each student linked to guardian
    const studentDetailsPromises = data.students.map(async (studentRel: StudentRelation) => {
      const studentId = studentRel.METADATA;

      try {
        const studentResponse = await fetch(
          `${apiLink}/admin/student/${studentId.replace("Student::", "")}`,
          { cache: "no-store" }
        );

        if (studentResponse.ok) {
          const studentData = await studentResponse.json();
          return {
            id: studentId,
            name: `${studentData.details?.firstName || ""} ${studentData.details?.lastName || ""}`.trim(),
            conditions: studentData.conditions || [],
            incidents: studentData.incidents || [],
          } as StudentDetails;
        }
      } catch (error) {
        console.error(`Error fetching student ${studentId}:`, error);
      }

      return {
        id: studentId,
        name: studentId,
        conditions: [],
        incidents: [],
      } as StudentDetails;
    });

    const studentsWithDetails = await Promise.all(studentDetailsPromises);
    return { ...data, studentsWithDetails };
  } catch (error) {
    console.error("Error fetching guardian:", error);
    return null;
  }
}

/* Fetch all students for dropdown */
async function getAllStudentsForDropdown(
  guardianId: string
): Promise<Array<{ id: string; name: string }>> {
  try {
    const res = await fetch(
      `${apiLink}/admin/guardian/students?guardianId=${guardianId}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.error(`Failed to fetch students for dropdown: ${res.status}`);
      return [];
    }

    const items = await res.json();

    if (!Array.isArray(items)) {
      console.error("Invalid response for students dropdown:", items);
      return [];
    }

    console.log(`Loaded ${items.length} students for dropdown:`, items);

    return items.map((s: any) => ({
      id: s.id,
      name: s.name || s.id,
    }));
  } catch (e) {
    console.error("Error fetching students list:", e);
    return [];
  }
}

export default async function GuardianDetailsPage({ params }: PageProps) {
  const { guardianId } = await params;

  // Load both guardian + student data concurrently
  const [guardianData, studentsOptions] = await Promise.all([
    getGuardianData(guardianId),
    getAllStudentsForDropdown(guardianId),
  ]);

  return (
    <GuardianDetailsClient
      guardianData={guardianData || {}}
      guardianId={guardianId}
      studentsOptions={studentsOptions}
      apiBase={apiLink}
    />
  );
}
