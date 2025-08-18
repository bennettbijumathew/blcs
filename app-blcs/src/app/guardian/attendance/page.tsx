"use client"

import { useState } from "react"
import {
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

import Sidebar from "@/components/guardian/common/sidebar"
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";

// Mock data for Cameron Wolley
const studentData = {
  id: 1,
  name: "Cameron Wolley",
  yearLevel: 4,
  age: 9,
  class: "Intermediate Level",
  attendance: {
    percentage: 92,
    present: 22,
    absent: 2,
    totalDays: 24,
  },
}

const attendanceRecords = [
  { date: "2024-01-15", status: "Present", timeIn: "8:45 AM", timeOut: "3:15 PM" },
  { date: "2024-01-14", status: "Present", timeIn: "8:50 AM", timeOut: "3:15 PM" },
  { date: "2024-01-13", status: "Absent", reason: "Sick leave - fever" },
  { date: "2024-01-12", status: "Present", timeIn: "8:40 AM", timeOut: "3:15 PM" },
  { date: "2024-01-11", status: "Present", timeIn: "8:55 AM", timeOut: "3:15 PM", note: "Late arrival" },
  { date: "2024-01-10", status: "Present", timeIn: "8:45 AM", timeOut: "3:15 PM" },
  { date: "2024-01-09", status: "Present", timeIn: "8:42 AM", timeOut: "3:15 PM" },
  { date: "2024-01-08", status: "Absent", reason: "Family emergency" },
  { date: "2024-01-07", status: "Present", timeIn: "8:48 AM", timeOut: "3:15 PM" },
  { date: "2024-01-06", status: "Present", timeIn: "8:45 AM", timeOut: "3:15 PM" },
]

const monthlyAttendanceData = [
  { month: "Sep", present: 20, absent: 2, percentage: 91 },
  { month: "Oct", present: 22, absent: 1, percentage: 96 },
  { month: "Nov", present: 19, absent: 3, percentage: 86 },
  { month: "Dec", present: 18, absent: 2, percentage: 90 },
  { month: "Jan", present: 22, absent: 2, percentage: 92 },
]

const weeklyPattern = [
  { day: "Monday", attendance: 95 },
  { day: "Tuesday", attendance: 98 },
  { day: "Wednesday", attendance: 92 },
  { day: "Thursday", attendance: 89 },
  { day: "Friday", attendance: 94 },
]

export default function ParentAttendancePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "records" | "patterns">("overview")

  const attendanceData = [
    { name: "Present", value: studentData.attendance.present, color: "#10b981" },
    { name: "Absent", value: studentData.attendance.absent, color: "#ef4444" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Present":
        return "bg-green-100 text-green-800"
      case "Absent":
        return "bg-red-100 text-red-800"
      case "Late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Present":
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />
      case "Absent":
        return <XCircleIcon className="w-4 h-4 text-red-600" />
      case "Late":
        return <ExclamationTriangleIcon className="w-4 h-4 text-yellow-600" />
      default:
        return <ClockIcon className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavHeader />
      <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
        {/* Sidebar */}
        <Sidebar activePage="attendance" />

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <main className="overflow-y-auto px-4 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">Attendance</h1>

              {/* Tab Navigation */}
              <div className="bg-white rounded-lg shadow-sm border mb-6">
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8 px-6 pt-4">
                    {[
                      { id: "overview", name: "Overview", icon: ChartBarIcon },
                      { id: "records", name: "Daily Records", icon: CalendarIcon },
                      { id: "patterns", name: "Attendance Patterns", icon: ClockIcon },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as "overview" | "records" | "patterns")}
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
                        {/* Attendance Summary */}
                        <div className="lg:col-span-2">
                          <div className="bg-white rounded-lg border shadow-sm">
                            <div className="p-6 border-b border-gray-200">
                              <h3 className="text-lg font-semibold flex items-center gap-2">
                                <CalendarIcon className="w-5 h-5" />
                                Attendance Summary
                              </h3>
                              <p className="text-sm text-gray-600 mt-1">
                                {studentData.name}&apos;s attendance record for this academic year
                              </p>
                            </div>
                            <div className="p-6">
                              <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="text-center p-4 bg-green-50 rounded-lg">
                                  <div className="text-2xl font-bold text-green-800">
                                    {studentData.attendance.present}
                                  </div>
                                  <div className="text-sm text-green-600">Days Present</div>
                                </div>
                                <div className="text-center p-4 bg-red-50 rounded-lg">
                                  <div className="text-2xl font-bold text-red-800">{studentData.attendance.absent}</div>
                                  <div className="text-sm text-red-600">Days Absent</div>
                                </div>
                                <div className="text-center p-4 bg-blue-50 rounded-lg">
                                  <div className="text-2xl font-bold text-blue-800">
                                    {studentData.attendance.totalDays}
                                  </div>
                                  <div className="text-sm text-blue-600">Total Days</div>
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

                        {/* Quick Stats */}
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
                                      studentData.attendance.percentage >= 95
                                        ? "text-green-600"
                                        : studentData.attendance.percentage >= 90
                                          ? "text-yellow-600"
                                          : "text-red-600"
                                    }`}
                                  >
                                    {studentData.attendance.percentage}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${
                                      studentData.attendance.percentage >= 95
                                        ? "bg-green-500"
                                        : studentData.attendance.percentage >= 90
                                          ? "bg-yellow-500"
                                          : "bg-red-500"
                                    }`}
                                    style={{ width: `${studentData.attendance.percentage}%` }}
                                  />
                                </div>
                                <div className="text-xs text-gray-500">
                                  {studentData.attendance.percentage >= 95
                                    ? "Excellent attendance!"
                                    : studentData.attendance.percentage >= 90
                                      ? "Good attendance"
                                      : "Needs improvement"}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-white rounded-lg border shadow-sm">
                            <div className="p-6 border-b border-gray-200">
                              <h3 className="text-lg font-semibold">This Month</h3>
                            </div>
                            <div className="p-6">
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-sm text-gray-600">Present</span>
                                  <span className="font-medium text-green-600">22 days</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-gray-600">Absent</span>
                                  <span className="font-medium text-red-600">2 days</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-gray-600">Late Arrivals</span>
                                  <span className="font-medium text-yellow-600">1 time</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Monthly Trend */}
                      <div className="bg-white rounded-lg border shadow-sm">
                        <div className="p-6 border-b border-gray-200">
                          <h3 className="text-lg font-semibold">Monthly Attendance Trend</h3>
                        </div>
                        <div className="p-6">
                          <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={monthlyAttendanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis domain={[80, 100]} />
                                <Tooltip />
                                <Line type="monotone" dataKey="percentage" stroke="#10b981" strokeWidth={3} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "records" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Daily Attendance Records</h3>
                        <span className="text-sm text-gray-500">Last 10 school days</span>
                      </div>

                      <div className="space-y-3">
                        {attendanceRecords.map((record, index) => (
                          <div key={index} className="bg-white rounded-lg border shadow-sm p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                {getStatusIcon(record.status)}
                                <div>
                                  <div className="font-medium">{record.date}</div>
                                  <div className="text-sm text-gray-600">
                                    {record.status === "Present" ? (
                                      <>
                                        In: {record.timeIn} • Out: {record.timeOut}
                                      </>
                                    ) : (
                                      record.reason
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
                    </div>
                  )}

                  {activeTab === "patterns" && (
                    <div className="space-y-6">
                      <div className="bg-white rounded-lg border shadow-sm">
                        <div className="p-6 border-b border-gray-200">
                          <h3 className="text-lg font-semibold">Weekly Attendance Pattern</h3>
                          <p className="text-sm text-gray-600 mt-1">Average attendance by day of the week</p>
                        </div>
                        <div className="p-6">
                          <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={weeklyPattern}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis domain={[80, 100]} />
                                <Tooltip />
                                <Bar dataKey="attendance" fill="#10b981" />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-2">Tuesday</div>
                          <p className="text-sm text-gray-600">Best attendance day (98%)</p>
                        </div>
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-orange-600 mb-2">Thursday</div>
                          <p className="text-sm text-gray-600">Most absences (89%)</p>
                        </div>
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-green-600 mb-2">8:45 AM</div>
                          <p className="text-sm text-gray-600">Average arrival time</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  )
}
