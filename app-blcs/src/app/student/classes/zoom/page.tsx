// Frontend to Backend connection
import Link from "next/link"
import dayjs from "dayjs"
import { cookies } from "next/headers"

interface ZoomSession {
  ID: string
  METADATA: string
  title: string
  startDate: string
  endDate: string
  zoomLink?: string
  recordingLink?: string
  description?: string
  recurring?: string
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || "";

async function getZoomData(classId: string) {
  try {
    const res = await fetch(`${apiLink}/student/classes/${classId}/zoom`, {
      cache: "no-store",
    })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    console.error("Error fetching zoom data:", error)
    return []
  }
}

export default async function StudentZoomPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  
  // Gets the class details from the stored cookie.
  const cookieStore = await cookies();
  const classId = cookieStore.get('currentClassId')?.value || '';
  
  const zoomData = await getZoomData(classId)
  const { tab } = await searchParams
  const activeTab = tab || "sessions"

  // Separate sessions (with zoomLink) and recordings (with recordingLink)
  const sessions = zoomData.filter((item: ZoomSession) => item.zoomLink)
  const recordings = zoomData.filter((item: ZoomSession) => item.recordingLink)

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A"
    return dayjs(dateString).format("dddd, D MMMM YYYY")
  }

  const formatDuration = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return "N/A"
    const start = dayjs(startDate)
    const end = dayjs(endDate)
    return `${start.format("h:mma")} - ${end.format("h:mma")}`
  }

  return (
    <div className="flex-1">
      <section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
        <div className="flex-1 content-center text-left">
          <h1 className="text-lg font-bold">Zoom</h1>
        </div>

        <div className="flex flex-1 items-center content-center justify-start sm:justify-end lg:justify-end">
          <Link
            href="?tab=sessions"
            className={`h-10 px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "sessions"
                ? "bg-emerald-700 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sessions
          </Link>
          <Link
            href="?tab=recordings"
            className={`h-10 content-center px-4 py-2 rounded-md font-medium transition-colors ml-2 ${
              activeTab === "recordings"
                ? "bg-emerald-700 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Recordings
          </Link>
        </div>
      </section>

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
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      No upcoming sessions
                    </td>
                  </tr>
                ) : (
                  sessions.map((session: ZoomSession) => (
                    <tr
                      key={session.METADATA}
                      className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <td className="p-4 font-medium">{session.title}</td>
                      <td className="p-4">{formatDate(session.startDate)}</td>
                      <td className="p-4">{formatDuration(session.startDate, session.endDate)}</td>
                      <td className="p-4">
                        <Link
                          href={session.zoomLink || "#"}
                          className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Link
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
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
                {recordings.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      No recordings available
                    </td>
                  </tr>
                ) : (
                  recordings.map((recording: ZoomSession) => (
                    <tr
                      key={recording.METADATA}
                      className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <td className="p-4 font-medium">{recording.title}</td>
                      <td className="p-4">{formatDate(recording.startDate)}</td>
                      <td className="p-4">{formatDuration(recording.startDate, recording.endDate)}</td>
                      <td className="p-4">
                        <Link
                          href={recording.recordingLink || "#"}
                          className="text-blue-600 hover:text-blue-800 underline bg-transparent p-0 h-auto"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Link
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}