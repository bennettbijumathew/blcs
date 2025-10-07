"use client"

import { useMemo } from "react"
import { CalendarIcon } from "@heroicons/react/24/outline"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

interface AttendanceRecord {
  ID: string
  METADATA: string
  status: "Present" | "Late" | "Not Present"
  studentId: string
  teacherId: string
  notes?: string
  creationDate?: string
}

interface AttendanceClientProps {
  attendanceRecords: AttendanceRecord[]
  studentName: string
}

export default function AttendanceClient({ attendanceRecords, studentName }: AttendanceClientProps) {
  const attendanceStats = useMemo(() => {
    const present = attendanceRecords.filter(r => r.status === "Present").length
    const late = attendanceRecords.filter(r => r.status === "Late").length
    const absent = attendanceRecords.filter(r => r.status === "Not Present").length

    return { present, late, absent }
  }, [attendanceRecords])

  const attendanceData = [
    { name: "Present", value: attendanceStats.present, color: "#10b981" },
    { name: "Late", value: attendanceStats.late, color: "#f59e0b" },
    { name: "Absent", value: attendanceStats.absent, color: "#ef4444" },
  ]

  return (
    <div>
      {/* Heading */}
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-1">
        <CalendarIcon className="w-5 h-5" />
        Attendance Summary
      </h2>
      <p className="text-sm text-gray-600 mb-6">{studentName}&apos;s attendance record</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6 text-center">
        <div className="p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-800">{attendanceStats.present}</div>
          <div className="text-sm text-green-600">Days Present</div>
        </div>
        <div className="p-4 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-800">{attendanceStats.late}</div>
          <div className="text-sm text-yellow-600">Late Arrivals</div>
        </div>
        <div className="p-4 bg-red-50 rounded-lg">
          <div className="text-2xl font-bold text-red-800">{attendanceStats.absent}</div>
          <div className="text-sm text-red-600">Days Absent</div>
        </div>
      </div>

      {/* Pie Chart */}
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
  )
}
