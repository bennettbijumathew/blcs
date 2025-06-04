'use client';

import { useState } from "react";

export default function Zoom() {
  const [activeTab, setActiveTab] = useState("sessions");

  // Links are just placeholder for now until client gives more info 
  const sessions = [
    {
      name: "Week 4 - Part One",
      date: "Monday, 28 April 2025",
      duration: "12:00pm - 1:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 4 - Part Two",
      date: "Tuesday, 29 April 2025",
      duration: "2:00pm - 4:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
  ];

  const recordings = [
    {
      name: "Week 1 - Part One",
      date: "Monday, 7 April 2025",
      duration: "12:00pm - 1:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 1 - Part Two",
      date: "Tuesday, 8 April 2025",
      duration: "2:00pm - 4:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 2 - Part One",
      date: "Monday, 14 April 2025",
      duration: "12:00pm - 1:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 2 - Part Two",
      date: "Tuesday, 15 April 2025",
      duration: "2:00pm - 4:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 3 - Part One",
      date: "Monday, 21 April 2025",
      duration: "12:00pm - 1:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
    {
      name: "Week 3 - Part Two",
      date: "Tuesday, 22 April 2025",
      duration: "2:00pm - 4:00pm",
      link: "https://blcsmelb.org/", // Individual link - can be changed
    },
  ];

  const handleLinkClick = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="p-6 space-y-4">
      {/* Header Section with Underline Tabs */}
      <div className="border-b-2 border-gray-500 pb-2 mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Zoom</h1>
        <div className="flex gap-4"> 
          <button
            onClick={() => setActiveTab("sessions")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "sessions"
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sessions
          </button>
          <button
            onClick={() => setActiveTab("recordings")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "recordings"
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Recordings
          </button>
        </div>
      </div>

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
                      <button 
                        onClick={() => handleLinkClick(session.link)}
                        className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                      >
                        Link
                      </button>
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
                      <button 
                        onClick={() => handleLinkClick(recording.link)}
                        className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                      >
                        Link
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
