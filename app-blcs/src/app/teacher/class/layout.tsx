'use client'
import QuickAccessSidebar from "@/components/teacher/quick-access/sidebar";

export default function TeacherClassLayout({children,}: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>

      {/* Main Content Container */}
      <div className="flex-1 bg-white border border-gray-400 rounded-lg p-6">
        {children}
      </div>
    </div>
  )
}
