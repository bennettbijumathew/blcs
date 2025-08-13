"use client"

import { useState } from "react"
import type { NextPage } from "next"
import Link from "next/link"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"
import { Bar } from "react-chartjs-2"
import { Calendar, momentLocalizer } from "react-big-calendar"
import moment from "moment"
import NavHeader from "@/components/guardian/common/header"
import Footer from "@/components/guardian/common/footer"
import Sidebar from "@/components/guardian/common/sidebar"
import "react-big-calendar/lib/css/react-big-calendar.css"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const localizer = momentLocalizer(moment)

interface EventItem {
  title: string
  start: Date
  end: Date
  resource?: { color: string }
}

const ChildrenPage: NextPage = () => {
  const [academicProgress] = useState({
    reading: 85,
    writing: 70,
    speaking: 92,
    cultural: 78,
  })

  const [attendance] = useState({
    percentage: 92,
    present: 22,
    absent: 2,
    monthly: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      data: [20, 22, 21, 22],
    },
  })

  const [upcomingEvents] = useState([
    { date: "2025-06-15", name: "Parent-Teacher Meeting" },
    { date: "2025-06-18", name: "Field Trip" },
    { date: "2025-06-22", name: "Cultural Workshop" },
  ])

  const [recentLearning] = useState([
    { topic: "Comprehension", progress: 80 },
    { topic: "Vocabulary", progress: 65 },
    { topic: "Math Basics", progress: 75 },
  ])

  const getCurrentWeekDates = () => {
    const today = new Date()
    const day = today.getDay()
    const sunday = new Date(today)
    sunday.setDate(today.getDate() - day)
    return Array.from({ length: 7 }, (_, i) => new Date(sunday.getTime() + i * 86400000))
  }

  const weekDates = getCurrentWeekDates()

  const events: EventItem[] = [
    {
      title: "Math",
      start: new Date(weekDates[1].setHours(8, 0)),
      end: new Date(weekDates[1].setHours(10, 0)),
      resource: { color: "#10b981" },
    },
    {
      title: "English",
      start: new Date(weekDates[2].setHours(9, 0)),
      end: new Date(weekDates[2].setHours(11, 0)),
      resource: { color: "#6366f1" },
    },
    {
      title: "Science",
      start: new Date(weekDates[3].setHours(10, 0)),
      end: new Date(weekDates[3].setHours(12, 0)),
      resource: { color: "#ef4444" },
    },
    {
      title: "Art",
      start: new Date(weekDates[4].setHours(11, 0)),
      end: new Date(weekDates[4].setHours(13, 0)),
      resource: { color: "#f59e0b" },
    },
    {
      title: "Social Studies",
      start: new Date(weekDates[5].setHours(13, 0)),
      end: new Date(weekDates[5].setHours(15, 0)),
      resource: { color: "#3b82f6" },
    },
  ]

  const downloadReport = () => {
    const content = `
    Academic Progress:
    - Reading: ${academicProgress.reading}%
    - Writing: ${academicProgress.writing}%
    - Speaking: ${academicProgress.speaking}%
    - Cultural: ${academicProgress.cultural}%
    `

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "Cameron_Report.txt"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavHeader />

      <div className="flex flex-1">
        <Sidebar />

        <div className="flex-1 overflow-hidden">
          <main className="overflow-y-auto px-4 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              {/* Header with buttons */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Cameron&apos;s Dashboard</h1>
                <div className="flex space-x-3">
                  {/* Download Report Button */}
                  <button
                    onClick={downloadReport}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Download Report
                  </button>
                  {/* Message Teacher Button as Link */}
                  <Link
                    href="/guardian/communication"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
                  >
                    Message Teacher
                  </Link>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
                {/* Academic Progress */}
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
                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="text-lg font-semibold mb-4">Attendance</h2>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-3xl font-bold">{attendance.percentage}%</p>
                      <p className="text-gray-600">
                        {attendance.present}/{attendance.present + attendance.absent} Present
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">{attendance.absent} Absent</p>
                    </div>
                  </div>
                  <div className="h-36">
                    <Bar
                      data={{
                        labels: attendance.monthly.labels,
                        datasets: [
                          { label: "Days Present", data: attendance.monthly.data, backgroundColor: "#3b82f6" },
                        ],
                      }}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                          y: { beginAtZero: true, max: Math.max(...attendance.monthly.data) + 2 },
                        },
                      }}
                    />
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
                  <ul className="divide-y divide-gray-200">
                    {upcomingEvents.map((evt) => (
                      <li key={evt.date} className="py-3 flex justify-between items-center">
                        <span className="font-medium text-gray-700">{moment(evt.date).format("DD MMM")}</span>
                        <span className="text-gray-800">{evt.name}</span>
                      </li>
                    ))}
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

              {/* Timetable Calendar */}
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
      </div>

      <Footer />
    </div>
  )
}

export default ChildrenPage

}
