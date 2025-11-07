export const dynamic = "force-dynamic";

import TeacherDetailsClient from "./TeacherDetailsClient";

// Type for a class item
interface TeacherClass {
  classCode?: string;
  className?: string;
}

// Type for teacher details
interface TeacherDetails {
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
  [key: string]: unknown; 
}

// Type for teacher data returned by API
interface TeacherData {
  id: string;
  details: TeacherDetails;
  classes: TeacherClass[];
  other: unknown[];
}

// Raw API response
interface RawTeacherData {
  id: string;
  details?: TeacherDetails;
  classes?: TeacherClass[];
  other?: unknown[];
}

interface PageProps {
  params: Promise<{ teacherId: string }>;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

async function getTeacherData(teacherId: string): Promise<TeacherData | null> {
  try {
    const response = await fetch(`${apiLink}/admin/teacher/${teacherId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch teacher: ${response.status}`);
      return null;
    }

    const data = (await response.json()) as RawTeacherData;
    console.log("Received teacher data:", data);

    return {
      id: data.id,
      details: data.details || {},
      classes: data.classes || [],
      other: data.other || [],
    };
  } catch (error) {
    console.error("Error fetching teacher:", error);
    return null;
  }
}

export default async function TeacherDetailsPage({ params }: PageProps) {
  // Await params to get the actual values
  const { teacherId } = await params;
  
  const teacherData = await getTeacherData(teacherId);

  return <TeacherDetailsClient teacherData={teacherData} teacherId={teacherId} />;
}