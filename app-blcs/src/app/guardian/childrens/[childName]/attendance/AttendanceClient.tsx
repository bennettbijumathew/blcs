<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
export const dynamic = "force-dynamic"

<<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
=======
"use client"

>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
import { useState, useMemo } from "react"
import {
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline"
import {
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
  // LineChart,
  // Line,
  // XAxis,
  // YAxis,
  // CartesianGrid,
=======
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
========
import AttendanceClient from "./AttendanceClient"
>>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/page.tsx
=======
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx

interface AttendanceRecord {
  ID: string
  METADATA: string
  status: "Present" | "Late" | "Not Present"
  studentId: string
  teacherId: string
  notes?: string
  creationDate?: string
}

<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
<<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
=======
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
interface AttendanceClientProps {
  attendanceRecords: AttendanceRecord[]
  studentId: string
  studentName: string
}

export default function AttendanceClient({ 
  attendanceRecords, 
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
  // studentId, 
=======
  studentId, 
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
  studentName 
}: AttendanceClientProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "records">("overview")

  const attendanceStats = useMemo(() => {
    const total = attendanceRecords.length
    const present = attendanceRecords.filter(r => r.status === "Present").length
    const late = attendanceRecords.filter(r => r.status === "Late").length
    const absent = attendanceRecords.filter(r => r.status === "Not Present").length
    const percentage = total > 0 ? Math.round(((present + late) / total) * 100) : 0

    return {
      total,
      present,
      late,
      absent,
      percentage
    }
  }, [attendanceRecords])

  const attendanceData = [
    { name: "Present", value: attendanceStats.present, color: "#10b981" },
    { name: "Late", value: attendanceStats.late, color: "#f59e0b" },
    { name: "Absent", value: attendanceStats.absent, color: "#ef4444" },
  ]

  const displayRecords = useMemo(() => {
    return attendanceRecords.map(record => {
      const lessonMatch = record.METADATA?.match(/Lesson::(\d+)/)
      const lessonNumber = lessonMatch ? lessonMatch[1] : "N/A"
      
      return {
        date: record.creationDate || `Lesson ${lessonNumber}`,
        status: record.status,
        reason: record.notes,
        note: record.status === "Late" ? record.notes : undefined
      }
    }).reverse()
  }, [attendanceRecords])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Present":
        return "bg-green-100 text-green-800"
      case "Not Present":
        return "bg-red-100 text-red-800"
      case "Late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
========
const apiLink = "http://localhost:3000"

async function getAttendanceData(studentId: string): Promise<AttendanceRecord[]> {
  try {
    const response = await fetch(`${apiLink}/guardian/attendance/${studentId}`, {
      cache: 'no-store'
    })
    if (!response.ok) {
      console.error(`Failed to fetch attendance: ${response.status}`)
      return []
>>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/page.tsx
    }
    const data = await response.json()
    return data || []
  } catch (error) {
    console.error("Error fetching attendance:", error)
    return []
  }
}

<<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
=======
    }
  }

>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Present":
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />
      case "Not Present":
        return <XCircleIcon className="w-4 h-4 text-red-600" />
      case "Late":
        return <ExclamationTriangleIcon className="w-4 h-4 text-yellow-600" />
      default:
        return <ClockIcon className="w-4 h-4 text-gray-600" />
    }
  }
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
========
interface PageProps {
  params: Promise<{ childId: string }>
}
>>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/page.tsx

export default async function AttendancePage({ params }: PageProps) {
  const resolvedParams = await params
  const childId = resolvedParams.childId
  
  // You might want to fetch child name from another API or pass it differently
  const studentName = `Child ${childId}`
  
  const attendanceRecords = await getAttendanceData(childId)
  
  return (
<<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
=======

  return (
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
    <main className="flex-1 overflow-y-auto pt-4">
      <div className="w-full lg:max-w-7xl lg:mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Attendance</h1>

        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6 pt-4">
              {[
                { id: "overview", name: "Overview", icon: ChartBarIcon },
                { id: "records", name: "Daily Records", icon: CalendarIcon },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "overview" | "records")}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-emerald-500 text-emerald-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg border shadow-sm">
                      <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          <CalendarIcon className="w-5 h-5" />
                          Attendance Summary
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {studentName}&apos;s attendance record
                        </p>
                      </div>
                      <div className="p-6">
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-800">
                              {attendanceStats.present}
                            </div>
                            <div className="text-sm text-green-600">Days Present</div>
                          </div>
                          <div className="text-center p-4 bg-yellow-50 rounded-lg">
                            <div className="text-2xl font-bold text-yellow-800">
                              {attendanceStats.late}
                            </div>
                            <div className="text-sm text-yellow-600">Late Arrivals</div>
                          </div>
                          <div className="text-center p-4 bg-red-50 rounded-lg">
                            <div className="text-2xl font-bold text-red-800">
                              {attendanceStats.absent}
                            </div>
                            <div className="text-sm text-red-600">Days Absent</div>
                          </div>
                        </div>

                        <div className="h-48">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={attendanceData}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={80}
                                dataKey="value"
                              >
                                {attendanceData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white rounded-lg border shadow-sm">
                      <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold">Attendance Status</h3>
                      </div>
                      <div className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Current Rate</span>
                            <span
                              className={`font-bold ${
                                attendanceStats.percentage >= 95
                                  ? "text-green-600"
                                  : attendanceStats.percentage >= 90
                                    ? "text-yellow-600"
                                    : "text-red-600"
                              }`}
                            >
                              {attendanceStats.percentage}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                attendanceStats.percentage >= 95
                                  ? "bg-green-500"
                                  : attendanceStats.percentage >= 90
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                              style={{ width: `${attendanceStats.percentage}%` }}
                            />
                          </div>
                          <div className="text-xs text-gray-500">
                            {attendanceStats.percentage >= 95
                              ? "Excellent attendance!"
                              : attendanceStats.percentage >= 90
                                ? "Good attendance"
                                : "Needs improvement"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border shadow-sm">
                      <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold">Total Records</h3>
                      </div>
                      <div className="p-6">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Present</span>
                            <span className="font-medium text-green-600">{attendanceStats.present} days</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Late</span>
                            <span className="font-medium text-yellow-600">{attendanceStats.late} times</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Absent</span>
                            <span className="font-medium text-red-600">{attendanceStats.absent} days</span>
                          </div>
                          <div className="flex justify-between pt-3 border-t">
                            <span className="text-sm font-medium text-gray-600">Total</span>
                            <span className="font-medium text-gray-900">{attendanceStats.total} records</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "records" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Attendance Records</h3>
                  <span className="text-sm text-gray-500">{displayRecords.length} total records</span>
                </div>

                {displayRecords.length > 0 ? (
                  <div className="space-y-3">
                    {displayRecords.map((record, index) => (
                      <div key={index} className="bg-white rounded-lg border shadow-sm p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {getStatusIcon(record.status)}
                            <div>
                              <div className="font-medium">{record.date}</div>
                              <div className="text-sm text-gray-600">
                                {record.status === "Present" || record.status === "Late" ? (
                                  <>Status: {record.status}</>
                                ) : (
                                  record.reason || "No reason provided"
                                )}
                              </div>
                              {record.note && <div className="text-xs text-yellow-600 mt-1">{record.note}</div>}
                            </div>
                          </div>
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.status)}`}
                          >
                            {record.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No attendance records found
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/attendance/AttendanceClient.tsx
========
    <AttendanceClient 
      attendanceRecords={attendanceRecords}
      studentId={childId}
      studentName={studentName}
    />
>>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/page.tsx
=======
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/attendance/AttendanceClient.tsx
  )
}