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

//Type for raw API items
interface RawTeacherItem {
  METADATA: string;
  ID: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

async function getTeachersData(): Promise<TeacherData[]> {
  try {
    const response = await fetch(`${apiLink}/admin/teachers`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch teachers: ${response.status}`)
      return []
    }
    
    const data = (await response.json()) as RawTeacherItem[]
    console.log("Received teachers data:", data)
    
    // Filter to only get Detail entries for the teachers list
    const teacherDetails: TeacherData[] = data
      .filter(item => item.METADATA === "Details" && item.ID.startsWith("Teacher::"))
      .map(item => ({
        ID: item.ID,
        firstName: item.firstName,
        lastName: item.lastName,
        gender: item.gender,
        birthDate: item.birthDate,
        email: item.email,
        phoneNumber: item.phoneNumber,
      }))
    
    return teacherDetails
  } catch (error) {
    console.error("Error fetching teachers:", error)
    return []
  }
}

export default async function TeachersPage() {
  const teachersData = await getTeachersData()
  return <TeachersClient teachersData={teachersData} />
}
