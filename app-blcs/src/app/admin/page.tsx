'use client'
import AdminSidebar from "@/components/admin/sidebar";
import Link from "next/link"; 
import {
  AcademicCapIcon,
  UserGroupIcon,
  UsersIcon,
  BookOpenIcon,
  EnvelopeIcon,
  BanknotesIcon,
  DocumentTextIcon,
  ArchiveBoxIcon,
  CalendarDaysIcon
} from "@heroicons/react/24/outline";

const stats = [
  { title: "Students", value: "300", icon: <AcademicCapIcon className="w-8 h-8" />, href: "/admin/students"},
  { title: "Teachers", value: "4", icon: <UserGroupIcon className="w-8 h-8" />, href: "/admin/teachers" },
  { title: "Parents", value: "521", icon: <UsersIcon className="w-8 h-8" />, href: "/admin/parents" },
];

const quickActions = [
  { title: "Moodle", icon: <BookOpenIcon className="w-8 h-8" />, href: "/admin/moodle" },
  { title: "Messages", icon: <EnvelopeIcon className="w-8 h-8" />, href: "/admin/messages" },
  { title: "Reports", icon: <DocumentTextIcon className="w-8 h-8" />, href: "/admin/reports" },
  { title: "Backlog", icon: <ArchiveBoxIcon className="w-8 h-8" />, href: "/admin/backlog" },
  { title: "Events", icon: <CalendarDaysIcon className="w-8 h-8" />, href: "/admin/events" },
];

export default function AdminDashboard() {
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
          <h2 className="text-3xl font-bold">Dashboard</h2>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats Cards - new link used here rather than anchor tags. Could be better than a tags because it shouldn't refresh all elements on the main dashboard. Could be implemented on all pages? */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Link
                key={index}
                href={stat.href}
                className="bg-white rounded-lg border border-gray-300 p-3 hover:shadow-md transition-shadow cursor-pointer group block"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-gray-600 font-medium">{stat.title}</p>
                  </div>
                  <div className="text-gray-400">
                    {stat.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>


          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700">
                    {action.title}
                  </h3>
                  <div className="text-gray-400 group-hover:text-gray-600">
                    {action.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}