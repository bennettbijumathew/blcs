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
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";
import "react-big-calendar/lib/css/react-big-calendar.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const localizer = momentLocalizer(moment);

interface EventItem {
  title: string;
  start: Date;
  end: Date;
  resource?: { color: string };
}

const ChildrenPage: NextPage = () => {
  const [academicProgress] = useState({
    reading: 85,
    writing: 70,
    speaking: 92,
    cultural: 78,
  });

  const [attendance] = useState({
    percentage: 92,
    present: 22,
    absent: 2,
    monthly: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      data: [20, 22, 21, 22],
    },
  });

  const [upcomingEvents] = useState([
    { date: "2025-06-15", name: "Parent-Teacher Meeting" },
    { date: "2025-06-18", name: "Field Trip" },
    { date: "2025-06-22", name: "Cultural Workshop" },
  ]);

  const [recentLearning] = useState([
    { topic: "Comprehension", progress: 80 },
    { topic: "Vocabulary", progress: 65 },
    { topic: "Math Basics", progress: 75 },
  ]);

  const getCurrentWeekDates = () => {
    const today = new Date();
    const day = today.getDay();
    const sunday = new Date(today);
    sunday.setDate(today.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => new Date(sunday.getTime() + i * 86400000));
  };

  const weekDates = getCurrentWeekDates();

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
  ];

  const downloadReport = () => {
    const content = `
    Academic Progress:
    - Reading: ${academicProgress.reading}%
    - Writing: ${academicProgress.writing}%
    - Speaking: ${academicProgress.speaking}%
    - Cultural: ${academicProgress.cultural}%
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Cameron_Report.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavHeader/>

      <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
        <aside className="hidden lg:flex lg:flex-col lg:self-start bg-white w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
          <div className="p-4 flex flex-col items-center">
            <Image src={file} alt="Child Avatar" width={80} height={80} className="rounded-full" />
            <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2>
            <p className="text-sm text-gray-600">Year 4 | Age 9</p>
            <p className="text-sm text-gray-600">Intermediate Level</p>
          </div>
          <nav className="mt-6">
            <a href="/childrens" className="block px-4 py-2 bg-emerald-100 text-emerald-900">Dashboard</a>
            <a href="/guardian/academicprogress" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Academic Progress</a>
            <a href="/children#assignments" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Assignments</a>
            <a href="/children#attendance" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Attendance</a>
            <a href="/children#behavior" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Behavior</a>
            <a href="/children#communication" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Teacher Communication</a>
            <a href="/children#resources" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Learning Resources</a>
            <a href="/children#cultural" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Cultural Activities</a>
            <a href="/financial" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Financial</a>
            <a href="/children#settings" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Settings</a>
            <a href="/children#change-child" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Change Child View</a>
            <a href="/guardian/feedback" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">Feedback</a>
          </nav>
        </aside>

        <div className="flex-1 overflow-hidden pb-5">
          <main className="overflow-y-auto px-4 pt-8 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
                  Cameron&apos;s Dashboard
                </h1>
                <div className="flex space-x-3">
                  <button
                    onClick={downloadReport}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Download Report
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    Message Teacher
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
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

                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="text-lg font-semibold mb-4">Attendance</h2>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-3xl font-bold">{attendance.percentage}%</p>
                      <p className="text-gray-600">{attendance.present}/{attendance.present + attendance.absent} Present</p>
                    </div>
                    <div>
                      <p className="text-gray-600">{attendance.absent} Absent</p>
                    </div>
                  </div>
                  <div className="h-36">
                    <Bar
                      data={{
                        labels: attendance.monthly.labels,
                        datasets: [{ label: "Days Present", data: attendance.monthly.data, backgroundColor: "#3b82f6" }],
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
            </div>
          </main>
        </div>
      </div>

      {/* TIMETABLE FULL WIDTH */}
      <div className="w-full px-4 lg:px-8 mb-10">
        <h2 className="text-lg text-center font-semibold mb-4">Timetable</h2>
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

      <Footer />
    </div>
  );
};

export default ChildrenPage;
