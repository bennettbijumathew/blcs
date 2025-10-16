export const dynamic = "force-dynamic"

import TeachersClient from "./TeachersClient"

interface TeacherData {
  ID: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

const apiLink = "http://localhost:3000"

async function getTeachersData(): Promise<TeacherData[]> {
  try {
    const response = await fetch(`${apiLink}/admin/teachers`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch teachers: ${response.status}`)
      return []
    }
    
    const data = await response.json()
    console.log("Received teachers data:", data)
    
    // Filter to only get Detail entries for the teachers list
    const teacherDetails = data.filter((item: any) => 
      item.METADATA === "Details" && item.ID.startsWith("Teacher::")
    );
    
    return teacherDetails || []
  } catch (error) {
    console.error("Error fetching teachers:", error)
    return []
  }
}

export default async function TeachersPage() {
  const teachersData = await getTeachersData()
  
  return <TeachersClient teachersData={teachersData} />
}