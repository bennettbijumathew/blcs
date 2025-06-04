'use client'

import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

export default function Moodle() {
  return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>

      {/* Main Content Container */}
      <div className="flex-1 border border-gray-400 rounded-lg p-6">
        <div className="h-fit mb-4 pb-2">
          <h1 className="font-bold text-lg">Moodle</h1>
        </div>

        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h2 className="font-semibold text-md mb-2">Course Materials</h2>
            <p className="text-gray-700 mb-3">
              Access your course materials, assignments, and resources through our Moodle platform.
            </p>
            <a
              href="https://blcsmelb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
            >
              Access Moodle
            </a>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-300">
            <h2 className="font-semibold text-md mb-2">Recent Activities</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• New assignment posted: Bengali Literature Essay</li>
              <li>• Quiz available: Cultural Traditions</li>
              <li>• Reading material uploaded: Modern Bengali Poetry</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
