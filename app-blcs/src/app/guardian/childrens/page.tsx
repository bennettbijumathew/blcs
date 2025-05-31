import { useState } from 'react';
import Image from 'next/image';
import type { NextPage } from 'next';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ChildrenPage: NextPage = () => {
  // Sample data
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
      labels: ['Jan', 'Feb', 'Mar', 'Apr'],
      data: [20, 22, 21, 22],
    },
  });

  const [upcomingEvents] = useState([
    { date: '25 Apr', name: 'Parent-Teacher Meeting' },
    { date: '28 Apr', name: 'Field Trip' },
    { date: '05 May', name: 'Cultural Workshop' },
  ]);

  const [recentLearning] = useState([
    { topic: 'Comprehension', progress: 80 },
    { topic: 'Vocabulary', progress: 65 },
    { topic: 'Math Basics', progress: 75 },
  ]);

  const timetable = [
    { time: '8am', subject: 'Math' },
    { time: '9am', subject: 'English' },
    { time: '10am', subject: 'Science' },
    { time: '11am', subject: 'Art' },
    { time: '1pm', subject: 'Social Studies' },
    { time: '2pm', subject: 'Physical Ed' },
  ];

  const attendanceChartData = {
    labels: attendance.monthly.labels,
    datasets: [
      {
        label: 'Days Present',
        data: attendance.monthly.data,
        backgroundColor: '#3b82f6', // Tailwind blue-500
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between bg-green-800 px-4 py-3 text-white">
        <div className="flex items-center space-x-2">
          <Image src="/logo.png" alt="BLCS Logo" width={40} height={40} />
          <span className="font-semibold">Bengali Language & Cultural School</span>
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="hover:underline">
            Home
          </a>
          <a href="#" className="hover:underline">
            Financials
          </a>
          <a href="#" className="hover:underline">
            Events
          </a>
          <a href="#" className="hover:underline">
            Children
          </a>
        </nav>
        <div className="relative">
          <button className="rounded-full bg-white text-green-800 p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A5 5 0 0112 15a5 5 0 016.879 2.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:flex-col bg-white w-64 border-r border-gray-200">
          <div className="p-4 flex flex-col items-center">
            <Image
              src="/avatar.png"
              alt="Child Avatar"
              width={80}
              height={80}
              className="rounded-full"
            />
            <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2>
            <p className="text-sm text-gray-600">Year 4 | Age 9</p>
            <p className="text-sm text-gray-600">Intermediate Level</p>
          </div>
          <nav className="mt-6 flex-1">
            {[
              'Dashboard',
              'Academic Programs',
              'Assignments',
              'Attendance',
              'Behavior',
              'Teacher Communication',
              'Learning Resources',
              'Cultural Activities',
              'Financial',
              'Settings',
              'Change Child View',
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">
                {item}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-6xl mx-auto">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Cameron's Dashboard</h1>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  Download Report
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">
                  Message Teacher
                </button>
              </div>
            </div>

            {/* Top Cards */}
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
                      ></div>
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
                <Bar data={attendanceChartData} options={{ responsive: true, maintainAspectRatio: false }} height={150} />
              </div>

              {/* Upcoming Events */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
                <ul className="space-y-3">
                  {upcomingEvents.map((evt) => (
                    <li key={evt.date} className="flex justify-between items-center">
                      <div className="flex-shrink-0">
                        <span className="block text-sm font-medium text-gray-700">{evt.date}</span>
                      </div>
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
                      <div
                        className="bg-blue-500 h-3 rounded-full"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timetable */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Cameron's Timetable</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-4 py-2 text-left text-gray-600">Time</th>
                      <th className="px-4 py-2 text-left text-gray-600">Subject</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timetable.map((slot) => (
                      <tr key={slot.time} className="border-t">
                        <td className="px-4 py-2">{slot.time}</td>
                        <td className="px-4 py-2">{slot.subject}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <footer className="mt-12 text-center text-gray-600 text-sm">
              © 2025 Bengali Language & Cultural School. All rights reserved.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChildrenPage;
