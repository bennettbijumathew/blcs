"use client"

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
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import dayjs from "dayjs"

interface AttendanceRecord {
  classId: string
  createdAt: string
  date: string
  lessonType: string
  notes: string
  roomNumber: string
  sessionId: string
  status: "present" | "absent" | "late"
  studentId: string
  studentName: string
  teacherId: string
  time: string
}

interface AttendanceClientProps {
  attendanceRecords: AttendanceRecord[]
  studentId: string
  studentName: string
}

export default function AttendanceClient({ 
  attendanceRecords, 
  studentName 
}: AttendanceClientProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "records">("overview")

  const attendanceStats = useMemo(() => {
    const total = attendanceRecords.length
    const present = attendanceRecords.filter(r => r.status === "present").length
    const late = attendanceRecords.filter(r => r.status === "absent").length
    const absent = attendanceRecords.filter(r => r.status === "late").length
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0
    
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

  // const displayRecords = useMemo(() => {
  //   return attendanceRecords.map(record => {
  //     const lessonMatch = record.sessionId?.match(/Lesson::(\d+)/)
  //     const lessonNumber = lessonMatch ? lessonMatch[1] : "N/A"
      
  //     return {
  //       date: record.createdAt || `Lesson ${lessonNumber}`,
  //       status: record.status,
  //       reason: record.notes,
  //       note: record.status === "late" ? record.notes : undefined
  //     }
  //   }).reverse()
  // }, [attendanceRecords])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800"
      case "absent":
        return "bg-red-100 text-red-800"
      case "late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />
      case "absent":
        return <XCircleIcon className="w-4 h-4 text-red-600" />
      case "late":
        return <ExclamationTriangleIcon className="w-4 h-4 text-yellow-600" />
      default:
        return <ClockIcon className="w-4 h-4 text-gray-600" />
    }
  }

  return (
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
                                  : attendanceStats.percentage >= 70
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
                                  : attendanceStats.percentage >= 70
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                              style={{ width: `${attendanceStats.percentage}%` }}
                            />
                          </div>
                          <div className="text-xs text-gray-500">
                            {attendanceStats.percentage >= 95
                              ? "Excellent attendance!"
                              : attendanceStats.percentage >= 70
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
                  <span className="text-sm text-gray-500">{attendanceRecords.length} total records</span>
                </div>

                {attendanceRecords.length > 0 ? (
                  <div className="space-y-3">
                    {attendanceRecords.map((record, index) => (
                      <div key={index} className="bg-white rounded-lg border shadow-sm p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {getStatusIcon(record.status)}
                            <div>
                              <div className="font-medium">{dayjs(record.date).format("dddd, MMMM D, YYYY, hh:mmA")}</div>
                              {/* <div className="text-sm text-gray-600">
                                {record.status === "present" || record.status === "late" ? (
                                  <>Status: {record.status}</>
                                ) : (
                                  record.notes || "No reason provided"
                                )}
                              </div> */}
                              {record.notes && <div className="text-sm text-gray-600 mt-1">{record.notes}</div>}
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
  )
}