export const dynamic = "force-dynamic"

import StudentDetailsClient from "./StudentDetailsClient"

interface StudentData {
  id: string;
  details: any;
  conditions: any[];
  incidents: any[];
  guardians: any[];
  other: any[];
}

const apiLink = "http://localhost:3000"

async function getStudentData(studentId: string): Promise<StudentData | null> {
  try {
    const response = await fetch(`${apiLink}/admin/student/${studentId}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch student: ${response.status}`)
      return null
    }
    
    const data = await response.json()
    console.log("Received student data:", data)
    
    return data
  } catch (error) {
    console.error("Error fetching student:", error)
    return null
  }
}

export default async function StudentDetailsPage({ params }: { params: { studentId: string } }) {
  const studentData = await getStudentData(params.studentId)
  
  return <StudentDetailsClient studentData={studentData} studentId={params.studentId} />
}