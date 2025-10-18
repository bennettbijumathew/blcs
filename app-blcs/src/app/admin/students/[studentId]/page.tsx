export const dynamic = "force-dynamic";

import StudentDetailsClient from "./StudentDetailsClient";

//types
interface StudentDetails {
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

interface Condition {
  conditions?: string;
  planOfAction?: string;
}

interface Incident {
  incidentType?: string;
  description?: string;
  date?: string;
}

interface GuardianRelation {
  guardianId: string;
  relationshipType?: string;
  firstName?: string;
  lastName?: string;
}

interface OtherData {
  [key: string]: unknown;
}

interface StudentData {
  id: string;
  details: StudentDetails;
  conditions: Condition[];
  incidents: Incident[];
  guardians: GuardianRelation[];
  other: OtherData[];
}

interface PageProps {
  params: Promise<{ studentId: string }>;
}

const apiLink = "http://localhost:3000";

async function getStudentData(studentId: string): Promise<StudentData | null> {
  try {
    const response = await fetch(`${apiLink}/admin/student/${studentId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch student: ${response.status}`);
      return null;
    }

    const data: StudentData = await response.json();
    console.log("Received student data:", data);

    return data;
  } catch (error) {
    console.error("Error fetching student:", error);
    return null;
  }
}

export default async function StudentDetailsPage({ params }: PageProps) {
  // Await params to get the actual values
  const { studentId } = await params;
  
  const studentData = await getStudentData(studentId);

  return (
    <StudentDetailsClient
      studentData={studentData}
      studentId={studentId}
    />
  );
}