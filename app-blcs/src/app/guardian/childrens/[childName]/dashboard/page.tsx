"use client"

import { useState, useEffect } from "react"
import type { NextPage } from "next"
import Link from "next/link"
import Cookies from "js-cookie"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"
import { ArrowPathIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import AttendanceClient from "./Attendance"
import DayTimetable from "@/components/common/timetable/event-timetable";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface AttendanceItem {
  status: "Present" | "Late" | "Not Present"
}

interface UpcomingEvent {
  title: string
  date: string
  calendarDate: string
}

interface DashboardData {
  attendance: AttendanceItem[]
  upcomingEvents: UpcomingEvent[]
}

const GuardianDashboardPage: NextPage = () => {
  const [studentId, setStudentId] = useState<string | null>(null)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [academicProgress] = useState({
    reading: 85,
    writing: 70,
    speaking: 92,
    cultural: 78,
  })

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId") ?? null;
    setStudentId(selectedChildId)
  }, [])

  useEffect(() => {
    if (!studentId) return

    const fetchDashboardData = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`http://localhost:3000/guardian/dashboard/${studentId}`, {
          cache: "no-store",
          credentials: "include",
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })

        if (!res.ok) {
          const errorBody = await res.json()
          throw new Error(errorBody.message || `Failed to fetch data (Status: ${res.status})`)
        }

        const data: DashboardData = await res.json()
        setDashboardData(data)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("Fetch error:", err)
        setError(err.message || "An unknown error occurred while fetching dashboard data.")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [studentId])

  const upcomingEvents = dashboardData?.upcomingEvents || []
  const events = upcomingEvents.map(evt => ({
    title: evt.title,
    calendarDate: evt.calendarDate,

  }))

  const downloadReport = () => {
    if (!studentId || !dashboardData) return

    const content = `
    Academic Progress:
    - Reading: ${academicProgress.reading}%
    - Writing: ${academicProgress.writing}%
    - Speaking: ${academicProgress.speaking}%
    - Cultural: ${academicProgress.cultural}%

    Attendance: (See Dashboard)

    Upcoming Events:
    ${upcomingEvents.map(evt => `- ${evt.title} on ${evt.date}`).join("\n")}
    `

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${studentId}_Report.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const LoadingOverlay = () => (
    <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10 rounded-lg">
      <ArrowPathIcon className="h-8 w-8 text-blue-600 animate-spin" />
      <span className="ml-3 text-lg font-medium text-gray-700">Loading Dashboard...</span>
    </div>
  )

  const ErrorOverlay = () => (
    <div className="absolute inset-0 bg-red-50/70 flex items-center justify-center z-10 rounded-lg p-4">
      <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
      <span className="ml-3 text-lg font-medium text-red-800 text-center">
        Error loading data: {error}
      </span>
      <button
        onClick={() => {
          if (studentId) {
            setError(null)
            setDashboardData(null)
            setLoading(true)
          }
        }}
        className="ml-4 px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
      >
        Retry
      </button>
    </div>
  )

  if (!studentId) {
    return <div className="p-4">Loading student information...</div>
  }

  return (
    <div className="flex-1 overflow-hidden relative">
      {(loading || error) && (
        <div className={`absolute inset-0 bg-white/70 z-10 flex items-center justify-center p-4 rounded-lg`}>
          {loading && <LoadingOverlay />}
          {error && <ErrorOverlay />}
        </div>
      )}

      <main className={`overflow-y-auto pt-4 ${loading || error ? "opacity-50 pointer-events-none" : ""}`}>
        <div className="w-full lg:max-w-7xl lg:mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">{studentId}&apos;s Dashboard</h1>
            <div className="flex space-x-3">
              <button
                onClick={downloadReport}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
                disabled={loading || !!error || !dashboardData}
              >
                Download Report
              </button>
              <Link
                href={`/guardian/childrens/${studentId}/communication`}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
              >
                Message Teacher
              </Link>
            </div>
          </div>

          {/* Academic Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Academic Progress</h2>
              {Object.entries(academicProgress).map(([subject, value]) => (
                <div key={subject} className="mb-4">
                  <div className="flex justify-between">
                    <span className="capitalize">{subject}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Attendance */}
            <div className="bg-white p-6 rounded-lg shadow col-span-1 lg:col-span-2">
              <AttendanceClient
                attendanceRecords={dashboardData?.attendance || []}
                studentName={studentId}
              />
            </div>

            {/* Upcoming Events */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
              <ul className="divide-y divide-gray-200">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map((evt, index) => (
                    <li key={index} className="py-3 flex justify-between items-center">
                      <span className="font-medium text-gray-700">{evt.date}</span>
                      <span className="text-gray-800">{evt.title}</span>
                    </li>
                  ))
                ) : (
                  <li className="py-3 text-gray-500 text-center">No upcoming events.</li>
                )}
              </ul>
            </div>
          </div>

          {/* Timetable */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4 text-center">Timetable</h2>
            <div className="bg-white p-6 rounded-lg shadow w-full">
                 <DayTimetable events={events} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default GuardianDashboardPage
