export const dynamic = "force-dynamic"

import AttendanceClient from "./AttendanceClient"

interface AttendanceRecord {
  ID: string
  METADATA: string
  status: "Present" | "Late" | "Not Present"
  studentId: string
  teacherId: string
  notes?: string
  creationDate?: string
}

const apiLink = "http://localhost:3000"

async function getAttendanceData(studentId: string): Promise<AttendanceRecord[]> {
  try {
    const response = await fetch(`${apiLink}/guardian/attendance/${studentId}`, {
      cache: 'no-store'
    })
    if (!response.ok) {
      console.error(`Failed to fetch attendance: ${response.status}`)
      return []
    }
    const data = await response.json()
    return data || []
  } catch (error) {
    console.error("Error fetching attendance:", error)
    return []
  }
}

interface PageProps {
  params: Promise<{ childId: string }>
}

export default async function AttendancePage({ params }: PageProps) {
  const resolvedParams = await params
  const childId = resolvedParams.childId
  
  // You might want to fetch child name from another API or pass it differently
  const studentName = `Child ${childId}`
  
  const attendanceRecords = await getAttendanceData(childId)
  
  return (
    <AttendanceClient 
      attendanceRecords={attendanceRecords}
      studentId={childId}
      studentName={studentName}
    />
  )
}