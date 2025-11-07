'use client'

import AdminSidebar from "@/components/admin/sidebar";

const moodleLink = process.env.NEXT_PUBLIC_MOODLE_LINK

export default function AdminMoodle() {
  	return (
    	<div className="flex min-h-screen bg-gray-100">
				<AdminSidebar/>
						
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
				<div className="flex gap-x-4 flex-1 p-6 space-y-4">
					<div className="flex-1 bg-green-50 p-4 rounded-lg border border-green-200">
						<h2 className="font-semibold text-md mb-2">Moodle Website</h2>
						<p className="text-gray-700 mb-3">
							Manage user accounts, adjust permissions, and configure settings through the Moodle platform.
						</p>
						<a
							href={moodleLink}
							target="_blank"
							rel="noopener noreferrer"
							className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
						>
							Access Moodle
						</a>
					</div>

					<div className="flex-1 bg-green-50 p-4 rounded-lg border border-green-200">
						<h2 className="font-semibold text-md mb-2">Course Management</h2>
						<p className="text-gray-700 mb-3">
							Create courses and enrol students into the course.
						</p>
						<a
							href={`${moodleLink}/admin/search.php#linkcourses`}
							target="_blank"
							rel="noopener noreferrer"
							className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
						>
							Manage Courses
						</a>
					</div>

					<div className="flex-1 bg-green-50 p-4 rounded-lg border border-green-200">
						<h2 className="font-semibold text-md mb-2">User Management</h2>
						<p className="text-gray-700 mb-3">
							Manage teacher and students	 that are enrolled in Mooodle.
						</p>
						<a
							href={`${moodleLink}/admin/search.php#linkusers`}
							target="_blank"
							rel="noopener noreferrer"
							className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block"
						>
							Manage Users
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}