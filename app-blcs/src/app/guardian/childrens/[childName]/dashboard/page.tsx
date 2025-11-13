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
import { ArrowPathIcon, CalendarIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import AttendanceClient from "./Attendance"
import DayTimetable from "@/components/common/timetable/event-timetable";
import AcademicProgressClient from "./AcademicProgress"
import dayjs from "dayjs"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

interface AttendanceItem {
  status: "present" | "absent" | "late"
}

interface UpcomingEvent {
  title: string
  date: string
  startDate: string
}

interface DashboardData {
  attendance: AttendanceItem[]
  events: UpcomingEvent[]
}

const GuardianDashboardPage: NextPage = () => {
  const [studentId, setStudentId] = useState<string | null>(null)
  const [studentFirstName, setStudentFirstName] = useState<string | null>(null)
  const [studentLastName, setStudentLastName] = useState<string | null>(null)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId") ?? null;
    const selectedChildFirstName = Cookies.get("selectedChildFirstName") ?? null;
    const selectedChildLastName = Cookies.get("selectedChildLastName") ?? null;
    setStudentId(selectedChildId)
    setStudentFirstName(selectedChildFirstName)
    setStudentLastName(selectedChildLastName)
  }, [])

  useEffect(() => {
    if (!studentId) return

    const fetchDashboardData = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${apiLink}/guardian/dashboard/${studentId}`, {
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
      } catch (err: any) {
        console.error("Fetch error:", err)
        setError(err.message || "An unknown error occurred while fetching dashboard data.")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [studentId])

  const upcomingEvents = dashboardData?.events.filter(evt => dayjs(evt.startDate).subtract(1, 'day').isAfter(dayjs())) ?? []
  const calendarEvents = dashboardData?.events.map(evt => ({
    title: evt.title,
    calendarDate: evt.startDate,
  }))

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
            <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">{studentFirstName} {studentLastName}&apos;s Dashboard</h1>
            <div className="flex space-x-3">
              <Link
                href={`/guardian/childrens/${studentFirstName}-${studentLastName}/communication`}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
              >
                Message Teacher
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {/* Academic Progress */} 
            <div className="bg-white p-6 rounded-lg shadow">
              <AcademicProgressClient studentId={studentId}/>
            </div>

            {/* Attendance */}
            <div className="bg-white p-6 rounded-lg shadow">
              <AttendanceClient
                attendanceRecords={dashboardData?.attendance || []}
                studentName={`${studentFirstName} ${studentLastName}`}
              />
            </div>
          </div>

          {/* Timetable */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 bg-white p-6 rounded-lg shadow">
                <div> 
                    <span className="inline-flex gap-2 items-center">
                        <CalendarIcon className="size-5"/>
                        <h2 className="text-lg font-semibold">Events Calendar</h2>
                    </span>
                </div>

                <DayTimetable events={calendarEvents} />
            </div>

            <div className="bg-white p-6 rounded-lg shadow col-span-1">
              <h2 className="text-lg font-semibold">Upcoming Events</h2>
              <section className="flex flex-col divide-y divide-gray-200">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map((evt, index) => (
                    <div key={index} className="py-2">
                      <h3 className="font-bold text-gray-800">{evt.title}</h3>
                      <p className="font-medium text-gray-700">{dayjs(evt.startDate).format("dddd, MMMM D, YYYY, hh:mmA")}</p>
                    </div>
                  ))
                ) : (
                  <div className="py-3 text-gray-500">No upcoming events.</div>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default GuardianDashboardPage
