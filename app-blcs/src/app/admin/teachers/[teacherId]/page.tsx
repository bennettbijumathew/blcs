export const dynamic = "force-dynamic"

import TeacherDetailsClient from "./TeacherDetailsClient"

interface TeacherData {
  id: string;
  details: any;
  classes: any[];
  other: any[];
}

const apiLink = "http://localhost:3000"

async function getTeacherData(teacherId: string): Promise<TeacherData | null> {
  try {
    const response = await fetch(`${apiLink}/admin/teacher/${teacherId}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch teacher: ${response.status}`)
      return null
    }
    
    const data = await response.json()
    console.log("Received teacher data:", data)
    
    return data
  } catch (error) {
    console.error("Error fetching teacher:", error)
    return null
  }
}

export default async function TeacherDetailsPage({ params }: { params: { teacherId: string } }) {
  const teacherData = await getTeacherData(params.teacherId)
  
  return <TeacherDetailsClient teacherData={teacherData} teacherId={params.teacherId} />
}