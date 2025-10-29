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
import { Calendar, momentLocalizer } from "react-big-calendar"
import moment from "moment"
import "react-big-calendar/lib/css/react-big-calendar.css"
import { ArrowPathIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import AttendanceClient from "./Attendance"
import AcademicProgressClient from "./AcademicProgress"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const localizer = momentLocalizer(moment)

interface AttendanceItem {
  status: "Present" | "Late" | "Not Present"
}

interface UpcomingEvent {
  title: string
  date: string
}

interface DashboardData {
  attendance: AttendanceItem[]
  upcomingEvents: UpcomingEvent[]
}

interface EventItem {
  title: string
  start: Date
  end: Date
  resource?: { color: string }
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

  const [recentLearning] = useState([
    { topic: "Comprehension", progress: 80 },
    { topic: "Vocabulary", progress: 65 },
    { topic: "Math Basics", progress: 75 },
  ])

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

  const getCurrentWeekDates = () => {
    const today = new Date()
    const day = today.getDay()
    const sunday = new Date(today)
    sunday.setDate(today.getDate() - day)
    return Array.from({ length: 7 }, (_, i) => new Date(sunday.getTime() + i * 86400000))
  }

  const weekDates = getCurrentWeekDates()

  const events: EventItem[] = [
    { title: "Math", start: new Date(weekDates[1].setHours(8, 0)), end: new Date(weekDates[1].setHours(10, 0)), resource: { color: "#10b981" } },
    { title: "English", start: new Date(weekDates[2].setHours(9, 0)), end: new Date(weekDates[2].setHours(11, 0)), resource: { color: "#6366f1" } },
    { title: "Science", start: new Date(weekDates[3].setHours(10, 0)), end: new Date(weekDates[3].setHours(12, 0)), resource: { color: "#ef4444" } },
    { title: "Art", start: new Date(weekDates[4].setHours(11, 0)), end: new Date(weekDates[4].setHours(13, 0)), resource: { color: "#f59e0b" } },
    { title: "Social Studies", start: new Date(weekDates[5].setHours(13, 0)), end: new Date(weekDates[5].setHours(15, 0)), resource: { color: "#3b82f6" } },
  ]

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
                href="/guardian/communication"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
              >
                Message Teacher
              </Link>
            </div>
          </div>

          {/* Academic Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
            <AcademicProgressClient studentId={studentId}/>
            {/* <div className="bg-white p-6 rounded-lg shadow">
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
            </div> */}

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

            {/* Recent Learning */}
            <div className="bg-white p-6 rounded-lg shadow xl:col-span-2">
              <h2 className="text-lg font-semibold mb-4">Recent Learning</h2>
              {recentLearning.map((item) => (
                <div key={item.topic} className="mb-4">
                  <div className="flex justify-between">
                    <span>{item.topic}</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timetable */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4 text-center">Timetable</h2>
            <div className="bg-white p-6 rounded-lg shadow w-full" style={{ height: 450 }}>
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                defaultDate={new Date()}
                defaultView="week"
                views={["week"]}
                toolbar={false}
                step={60}
                showMultiDayTimes={false}
                min={new Date(new Date().setHours(7, 0, 0, 0))}
                max={new Date(new Date().setHours(18, 0, 0, 0))}
                scrollToTime={new Date()}
                formats={{
                  weekdayFormat: (date, culture, loc) => loc!.format(date, "ddd dd", culture),
                  timeGutterFormat: (date, culture, loc) => loc!.format(date, "h:mm a", culture),
                }}
                style={{ height: "100%" }}
                eventPropGetter={(event) => ({
                  style: {
                    backgroundColor: event.resource?.color || "#3b82f6",
                    borderRadius: "8px",
                    color: "white",
                    fontWeight: "bold",
                  },
                })}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default GuardianDashboardPage
