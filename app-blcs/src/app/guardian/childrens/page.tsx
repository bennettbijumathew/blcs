// pages/children.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { NextPage } from "next";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import file from "../../../../public/file.svg";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import "react-big-calendar/lib/css/react-big-calendar.css";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Set up Big Calendar localizer
const localizer = momentLocalizer(moment);

interface EventItem {
  title: string;
  start: Date;
  end: Date;
}

const ChildrenPage: NextPage = () => {
  // Academic Progress data
  const [academicProgress] = useState({
    reading: 85,
    writing: 70,
    speaking: 92,
    cultural: 78,
  });

  // Attendance data
  const [attendance] = useState({
    percentage: 92,
    present: 22,
    absent: 2,
    monthly: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      data: [20, 22, 21, 22],
    },
  });

  // Upcoming Events data
  const [upcomingEvents] = useState([
    { date: "2025-04-25", name: "Parent-Teacher Meeting" },
    { date: "2025-04-28", name: "Field Trip" },
    { date: "2025-05-05", name: "Cultural Workshop" },
  ]);

  // Recent Learning data
  const [recentLearning] = useState([
    { topic: "Comprehension", progress: 80 },
    { topic: "Vocabulary", progress: 65 },
    { topic: "Math Basics", progress: 75 },
  ]);

  // Timetable events for react-big-calendar
  const [events] = useState<EventItem[]>([
    {
      title: "Math",
      start: new Date("2025-04-10T08:00:00"),
      end: new Date("2025-04-10T09:00:00"),
    },
    {
      title: "English",
      start: new Date("2025-04-10T09:00:00"),
      end: new Date("2025-04-10T10:00:00"),
    },
    {
      title: "Science",
      start: new Date("2025-04-10T10:00:00"),
      end: new Date("2025-04-10T11:00:00"),
    },
    {
      title: "Art",
      start: new Date("2025-04-10T11:00:00"),
      end: new Date("2025-04-10T12:00:00"),
    },
    {
      title: "Social Studies",
      start: new Date("2025-04-10T13:00:00"),
      end: new Date("2025-04-10T14:00:00"),
    },
    {
      title: "Physical Ed",
      start: new Date("2025-04-10T14:00:00"),
      end: new Date("2025-04-10T15:00:00"),
    },
  ]);

  // Prepare attendance chart data
  const attendanceChartData = {
    labels: attendance.monthly.labels,
    datasets: [
      {
        label: "Days Present",
        data: attendance.monthly.data,
        backgroundColor: "#3b82f6", // Tailwind blue-500
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 1. Shared Header */}
      <Header />

      {/* 2. Sidebar + Top “summary cards” flex container */}
      <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
        {/* 2a. Sidebar (only on lg+) */}
        <aside className="hidden lg:flex lg:flex-col lg:self-start bg-white w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
          <div className="p-4 flex flex-col items-center">
            <Image
              src={file}
              alt="Child Avatar"
              width={80}
              height={80}
              className="rounded-full"
            />
            <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2>
            <p className="text-sm text-gray-600">Year 4 | Age 9</p>
            <p className="text-sm text-gray-600">Intermediate Level</p>
          </div>

          <nav className="mt-6">
            {/* Dashboard (always highlighted) */}
            <a
              href="/children"
              className="block px-4 py-2 bg-emerald-100 text-emerald-900"
            >
              Dashboard
            </a>

            {/* All other tabs (no highlight) */}
            <a
              href="/children#programs"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Academic Programs
            </a>
            <a
              href="/children#assignments"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Assignments
            </a>
            <a
              href="/children#attendance"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Attendance
            </a>
            <a
              href="/children#behavior"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Behavior
            </a>
            <a
              href="/children#communication"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Teacher Communication
            </a>
            <a
              href="/children#resources"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Learning Resources
            </a>
            <a
              href="/children#cultural"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Cultural Activities
            </a>
            <a
              href="/financial"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Financial
            </a>
            <a
              href="/children#settings"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Settings
            </a>
            <a
              href="/children#change-child"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Change Child View
            </a>
          </nav>
        </aside>

        {/* 2b. Top summary cards (next to sidebar on lg) */}
        <div className="flex-1 overflow-hidden">
          <main className="overflow-y-auto px-4 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              {/* Title + Buttons */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
                  Cameron&apos;s Dashboard
                </h1>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                    Download Report
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">
                    Message Teacher
                  </button>
                </div>
              </div>

              {/* Summary Cards Grid */}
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
                        <div
                          className="bg-green-500 h-3 rounded-full"
                          style={{ width: `${value}%` }}
                        />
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
                          {
                            label: "Days Present",
                            data: attendance.monthly.data,
                            backgroundColor: "#3b82f6",
                          },
                        ],
                      }}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                          y: {
                            beginAtZero: true,
                            max: Math.max(...attendance.monthly.data) + 2,
                          },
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
                        <span className="font-medium text-gray-700">
                          {moment(evt.date).format("DD MMM")}
                        </span>
                        <span className="text-gray-800">{evt.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recent Learning (spans 2 columns on xl) */}
                <div className="bg-white p-6 rounded-lg shadow xl:col-span-2">
                  <h2 className="text-lg font-semibold mb-4">Recent Learning</h2>
                  {recentLearning.map((item) => (
                    <div key={item.topic} className="mb-4">
                      <div className="flex justify-between">
                        <span>{item.topic}</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-blue-500 h-3 rounded-full"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* 3. TIMETABLE & FOOTER */}
      <div className="w-full px-4 lg:px-8 mb-8">
        <h2 className="text-lg text-center font-semibold mb-4">Timetable</h2>
        <div className="bg-white p-6 rounded-lg shadow w-full" style={{ height: 400 }}>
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
              weekdayFormat: (date, culture, loc) =>
                loc!.format(date, "ddd d", culture),
              timeGutterFormat: (date, culture, loc) =>
                loc!.format(date, "h:mm a", culture),
            }}
            style={{ height: "100%" }}
          />
        </div>
      </div>

      {/* 4. Footer (full viewport width) */}
      <Footer />
    </div>
  );
};

export default ChildrenPage;
