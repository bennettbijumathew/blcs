'use client';

import QuickAccessSidebar from "@/components/student/quick-access/sidebar";
import Link from "next/link";
import { useState } from "react";

// These are pLaceholder variables that are used throughout the code.
const sessions = [
  {
    name: "Week 4 - Part One",
    date: "Monday, 28 April 2025",
    duration: "12:00pm - 1:00pm",
    link: "https://blcsmelb.org/",
  },
  {
    name: "Week 4 - Part Two",
    date: "Tuesday, 29 April 2025",
    duration: "2:00pm - 4:00pm",
    link: "https://blcsmelb.org/", 
  },
];

const recordings = [
  {
    name: "Week 1 - Part One",
    date: "Monday, 7 April 2025",
    duration: "12:00pm - 1:00pm",
    link: "https://blcsmelb.org/",
  },
  {
    name: "Week 1 - Part Two",
    date: "Tuesday, 8 April 2025",
    duration: "2:00pm - 4:00pm",
    link: "https://blcsmelb.org/",
  },
  {
    name: "Week 2 - Part One",
    date: "Monday, 14 April 2025",
    duration: "12:00pm - 1:00pm",
    link: "https://blcsmelb.org/", 
  },
  {
    name: "Week 2 - Part Two",
    date: "Tuesday, 15 April 2025",
    duration: "2:00pm - 4:00pm",
    link: "https://blcsmelb.org/",
  },
  {
    name: "Week 3 - Part One",
    date: "Monday, 21 April 2025",
    duration: "12:00pm - 1:00pm",
    link: "https://blcsmelb.org/", 
  },
  {
    name: "Week 3 - Part Two",
    date: "Tuesday, 22 April 2025",
    duration: "2:00pm - 4:00pm",
    link: "https://blcsmelb.org/", 
  },
];

export default function Zoom() {
  const [activeTab, setActiveTab] = useState("sessions");

  return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>
    
      <div className="flex-1">
        <section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
          <div className="flex-1 content-center text-left">
            <h1 className="text-lg font-bold"> 
              Zoom
            </h1>
          </div>

          <div className="flex flex-1 items-center content-center sm:justify-center md:justify-end lg:justify-end">
            <button
              onClick={() => setActiveTab("sessions")}
              className={`h-10 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === "sessions"
                  ? "bg-emerald-700 text-white hover:bg-green-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Sessions
            </button>
            <button
              onClick={() => setActiveTab("recordings")}
              className={`h-10 content-center px-4 py-2 rounded-md font-medium transition-colors ml-2 ${
                activeTab === "recordings"
                  ? "bg-emerald-700 text-white hover:bg-green-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Recordings
            </button>

          </div>
        </section>

        {/* Content Section with Border and rounded corners */}
        <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
          <div className="p-0"> 
            {activeTab === "sessions" && (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left font-semibold text-black border-b border-gray-300 rounded-tl-lg">
                      <div className="p-4">Session Name</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300">
                      <div className="p-4">Date</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300">
                      <div className="p-4">Duration</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300 rounded-tr-lg">
                      <div className="p-4">Link</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                      <td className="p-4 font-medium">{session.name}</td>
                      <td className="p-4">{session.date}</td>
                      <td className="p-4">{session.duration}</td>
                      <td className="p-4">
                        <Link 
                          href={session.link}
                          className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                        >
                          Link
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === "recordings" && (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left font-semibold text-black border-b border-gray-300 rounded-tl-lg">
                      <div className="p-4">Recording Name</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300">
                      <div className="p-4">Date</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300">
                      <div className="p-4">Duration</div>
                    </th>
                    <th className="text-left font-semibold text-black border-b border-gray-300 rounded-tr-lg">
                      <div className="p-4">Link</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recordings.map((recording, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                      <td className="p-4 font-medium">{recording.name}</td>
                      <td className="p-4">{recording.date}</td>
                      <td className="p-4">{recording.duration}</td>
                      <td className="p-4">
                        <Link 
                          href={recording.link}
                          className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                        >
                          Link
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
