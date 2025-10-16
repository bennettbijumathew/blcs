export const dynamic = "force-dynamic"

import StudentsClient from "./StudentsClient"

interface StudentData {
  ID: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
}

const apiLink = "http://localhost:3000"

async function getStudentsData(): Promise<StudentData[]> {
  try {
    const response = await fetch(`${apiLink}/admin/students`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch students: ${response.status}`)
      return []
    }
    
    const data = await response.json()
    console.log("Received students data:", data)
    
    // Filter to only get Detail entries for the students list
    const studentDetails = data.filter((item: any) => 
      item.METADATA === "Details" && item.ID.startsWith("Student::")
    );
    
    return studentDetails || []
  } catch (error) {
    console.error("Error fetching students:", error)
    return []
  }
}

export default async function StudentsPage() {
  const studentsData = await getStudentsData()
  
  return <StudentsClient studentsData={studentsData} />
}