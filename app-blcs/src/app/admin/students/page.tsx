export const dynamic = "force-dynamic";

import StudentsClient from "./StudentsClient";

interface StudentData {
  ID: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
}

//types
interface RawStudent {
  ID: string;
  METADATA?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
}

const apiLink = "http://localhost:3000";

async function getStudentsData(): Promise<StudentData[]> {
  try {
    const response = await fetch(`${apiLink}/admin/students`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch students: ${response.status}`);
      return [];
    }

    const data: RawStudent[] = await response.json();
    console.log("Received students data:", data);

    // Filter only Detail entries for students
    const studentDetails = data.filter(
      (item: RawStudent) =>
        item.METADATA === "Details" && item.ID.startsWith("Student::")
    )
    );

    return studentDetails;
  } catch (error) {
    console.error("Error fetching students:", error);
    return [];
  }
}

export default async function StudentsPage() {
  const studentsData = await getStudentsData();

  return <StudentsClient studentsData={studentsData} />;
}
