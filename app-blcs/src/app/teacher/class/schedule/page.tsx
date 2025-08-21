"use client"

import Timetable from "@/components/teacher/timetable/timetable"
import PageHeader from "@/components/teacher/page/page-header"
export default function TeacherSchedulePage() {
  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Schedule" />

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        <Timetable />
      </div>
    </div>
  )
}
