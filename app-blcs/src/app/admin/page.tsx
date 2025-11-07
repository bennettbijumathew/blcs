'use client'
import AdminSidebar from "@/components/admin/sidebar";
import Link from "next/link"; 
import { useState, useEffect } from "react";
import {
  AcademicCapIcon,
  UserGroupIcon,
  UsersIcon,
  BookOpenIcon,
  ClipboardDocumentIcon,
  ArchiveBoxIcon,
  CalendarDaysIcon,
  HomeIcon,
  ClockIcon
} from "@heroicons/react/24/outline";

interface AdminStats {
  students: number;
  teachers: number;
  guardians: number;
  total: number;
}

const quickActions = [
  { title: "Moodle", icon: <BookOpenIcon className="w-8 h-8" />, href: "/admin/moodle" },
  { title: "Feedback", icon: <ClipboardDocumentIcon className="w-8 h-8" />, href: "/admin/feedback" },
  { title: "Backlog", icon: <ArchiveBoxIcon className="w-8 h-8" />, href: "/admin/backlog" },
  { title: "Events", icon: <CalendarDaysIcon className="w-8 h-8" />, href: "/admin/events" },
  { title: "Timetable", icon: <ClockIcon className="w-8 h-8" />, href: "/admin/timetable" },
  { title: "Homepage", icon: <HomeIcon className="w-8 h-8" />, href: "/" },
];

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({ students: 0, teachers: 0, guardians: 0, total: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const url = `${apiLink}/admin/stats`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        console.error('Failed to fetch stats:', response.status);
        return;
      }
      
      const data = await response.json();
      console.log('Received stats data');
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statsCards = [
    {
      title: "Students",
      value: loading ? "..." : stats.students.toString(),
      icon: <AcademicCapIcon className="w-8 h-8" />,
      href: "/admin/students",
    },
    {
      title: "Teachers",
      value: loading ? "..." : stats.teachers.toString(),
      icon: <UserGroupIcon className="w-8 h-8" />,
      href: "/admin/teachers",
    },
    {
      title: "Guardians",
      value: loading ? "..." : stats.guardians.toString(),
      icon: <UsersIcon className="w-8 h-8" />,
      href: "/admin/guardians",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-5">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Welcome!</h1>
            <span className="text-gray-700 font-medium">School Management Website</span>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Dashboard</h2>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats Cards - Live data from Cognito */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {statsCards.map((stat, index) => (
              <Link
                key={index}
                href={stat.href}
                className="bg-white rounded-lg border border-gray-300 px-6 py-4 hover:shadow-md transition-shadow cursor-pointer group block"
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