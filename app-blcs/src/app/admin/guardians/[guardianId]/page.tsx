export const dynamic = "force-dynamic";

import GuardianDetailsClient from "./GuardianDetailsClient";

//Types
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

const apiLink = "http://localhost:3000";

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
    console.log("Received guardian data:", data);

    if (!data.students) {
      return data;
    }

    //Fetch student details for each student relationship
    const studentDetailsPromises = data.students.map(async (studentRel: StudentRelation) => {
      const studentId = studentRel.METADATA; // e.g. "Student::1"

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

    return {
      ...data,
      studentsWithDetails,
    };
  } catch (error) {
    console.error("Error fetching guardian:", error);
    return null;
  }
}

export default async function GuardianDetailsPage({ params }: PageProps) {
  // Await params to get the actual values
  const { guardianId } = await params;
  
  const guardianData = await getGuardianData(guardianId);

  return (
    <GuardianDetailsClient
      guardianData={guardianData || {}}
      guardianId={guardianId}
    />
  );
}