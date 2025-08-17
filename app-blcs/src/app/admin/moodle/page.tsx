'use client'

import AdminSidebar from "@/components/admin/sidebar";

export default function AdminMoodle() {
  return (
    <div className="flex min-h-screen bg-gray-100">
          <AdminSidebar />
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Welcome, John</h1>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-700 font-medium">John Smith</span>
                  <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
    
            {/* Dashboard Header */}
            <div className="bg-red-500 text-white px-6 py-6">
              <h2 className="text-3xl font-bold">Moodle</h2>
            </div>

            {/* Main Content Container */}
      <div className="flex-1 border border-gray-400 rounded-lg p-6">
        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h2 className="font-semibold text-md mb-2">Course Materials</h2>
            <p className="text-gray-700 mb-3">
              Manage user accounts, adjust permissions, and configure settings through our Moodle platform.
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
              <li>• 24 new student logins today</li>
              <li>• 3 assignments submitted in Bengali Literature</li>
              <li>• Quiz results updated in Cultural Traditions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
</div>
  )
}
