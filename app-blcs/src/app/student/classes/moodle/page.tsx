import PageHeader from "@/components/teacher/page/header";
import { cookies } from "next/headers";

export default async function Moodle() {
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''
  const moodleLink = `${process.env.NEXT_PUBLIC_MOODLE_LINK}/course/view.php?id=${classId}`

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
      <PageHeader title="Moodle"/>

      <div className="flex-1 flex flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        {/* Main Content Container */}
        <div className="flex-1 border border-gray-400 rounded-lg p-4 space-y-4">
          <div className="bg-green-50 p-4 rounded-md border border-green-200">
            <h2 className="font-semibold text-md mb-2">Course Materials</h2>
            <p className="text-gray-700 mb-3">
              Access your course materials, assignments, and resources through our Moodle platform.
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
        </div>
      </div>
    </div>
  )
}