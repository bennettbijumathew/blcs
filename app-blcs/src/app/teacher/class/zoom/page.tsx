import dayjs from "dayjs"
import PageHeader from "@/components/teacher/page/header"
import { CalendarIcon, PlusIcon, TrashIcon, VideoCameraIcon } from "@heroicons/react/24/outline"
import { cookies } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"
import Form from "next/form"

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

interface ZoomItem {
  ID: string
  METADATA: string
  title: string
  startDate: string
  endDate: string
  zoomLink?: string
  recordingLink?: string
  description?: string
  recurruring: string
}

async function deleteZoomEntry(formData: FormData) {
    "use server"

    // Gets the class details from the stored cookie.
    const cookieStore = await cookies();
    const classId = cookieStore.get('currentClassId')?.value || '';

    const data = {
      "zoomId": formData.get("zoomId"),
    }
    
    // Deletes the zoom entry
    const response = await fetch(`${apiLink}/teacher/classes/${classId}/${data.zoomId}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
            ContentType: "application/json"
        },
        body: JSON.stringify(data),
        credentials: "include"
    });

    // If the zoom entry has been deleted, head to the announcements list
    if (await response.status == 201 || await response.status == 200) {
      redirect(`/teacher/class/zoom?tab=${formData.get("entryType")}`);
    }
    else {
      const newError = await response.json()
      console.log(newError)
      redirect(`/teacher/class/zoom?tab=${formData.get("entryType")}&error=${encodeURIComponent(newError.message)}`);
    }
}

async function getZoomData(classId: string) {
  try {
    const res = await fetch(`${apiLink}/teacher/classes/${classId}/zoom/`, {
      cache: "no-store",
    })

    if (!res.ok) {
      return []
    }

    const data: ZoomItem[] = await res.json()
    return data
  } catch (error) {
    console.error("Error fetching Zoom data:", error)
    return [] 
  }
  }

function formatTime(time: string) {
  return dayjs(`2000-01-01T${time}`).format("h:mm A")
}

function formatDate(dateString: string) {
  return dayjs(dateString).format("dddd, MMMM D, YYYY")
}

export default async function TeacherZoomPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string, error?: string }>
}) {
  // Gets the class id from the cookies
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''
  const zoomData = await getZoomData(classId)
  const params = await searchParams
  const activeTab = params.tab || "sessions"
  const error = params.error || "";

  // Separate sessions (with zoomLink) and recordings (with recordingLink)
  const sessions = zoomData
    .filter((item) => item.zoomLink)
    .map((item) => ({
      id: item.METADATA.split("::")[1],
      name: item.title || "Untitled Session",
      date: formatDate(item.startDate),
      startTime: formatTime(item.startDate),
      endTime: formatTime(item.endDate),
      link: item.zoomLink || "",
      isRecurring: item.recurruring !== "one-time",
      recurringPattern: item.recurruring || "weekly",
      description: item.description || "",
    }))

  const recordings = zoomData
    .filter((item) => item.recordingLink)
    .map((item) => {
      const start = dayjs(item.startDate)
      const end = dayjs(item.endDate)
      const durationMinutes = end.diff(start, "minute")
      const hours = Math.floor(durationMinutes / 60)
      const minutes = durationMinutes % 60
      const duration =
        hours > 0
          ? `${hours} hour${hours > 1 ? "s" : ""}${minutes > 0 ? ` ${minutes} minutes` : ""}`
          : `${minutes} minutes`

      return {
        id: item.METADATA.split("::")[1],
        name: item.title || "Untitled Recording",
        date: formatDate(item.startDate),
        duration,
        link: item.recordingLink || "",
        description: item.description || "",
      }
    })

  return (
    <div className="flex flex-col flex-1 gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Zoom">
        {
          activeTab === "sessions" 
          ? 
          <Link
            href="/teacher/class/zoom/add-session"
            className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Add Session
          </Link>
          :
          <Link
            href="/teacher/class/zoom/add-recording"
            className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Add Recording
          </Link>
        }
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">{activeTab === "sessions" ? "Zoom Sessions" : "Zoom Recordings"}</h2>

          <div className="flex gap-2">
            <a
              href="?tab=sessions"
              className={`flex items-center px-4 py-2 rounded-md ${
                activeTab === "sessions"
                  ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <VideoCameraIcon className="h-4 w-4 mr-2" />
              Sessions
            </a>
            <a
              href="?tab=recordings"
              className={`flex items-center px-4 py-2 rounded-md ${
                activeTab === "recordings"
                  ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <CalendarIcon className="h-4 w-4 mr-2" />
              Recordings
            </a>
          </div>

        </div>

        <div className="border border-gray-300 rounded-lg overflow-hidden">
          {activeTab === "sessions" && (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-700">Session Name</th>
                  <th className="text-left p-4 font-medium text-gray-700">Date & Time</th>
                  <th className="text-left p-4 font-medium text-gray-700">Recurring</th>
                  <th className="text-left p-4 font-medium text-gray-700">Link</th>
                  <th className="text-left p-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.length > 0 ? (
                  sessions.map((session) => (
                    <tr key={session.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{session.name}</div>
                          {session.description && <div className="text-sm text-gray-500">{session.description}</div>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div>{formatDate(session.date)}</div>
                        <div className="text-sm text-gray-500">
                          {formatTime(session.startTime)} - {formatTime(session.endTime)}
                        </div>
                      </td>
                      <td className="p-4">
                        {session.isRecurring ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {session.recurringPattern}
                          </span>
                        ) : (
                          <span className="text-gray-500">One-time</span>
                        )}
                      </td>
                      <td className="p-4">
                        {session.link ? (
                          <a
                            href={session.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 underline"
                          >
                            Join Meeting
                          </a>
                        ) : (
                          <span className="text-gray-400">No link</span>
                        )}
                      </td>
                      <td className="p-4">
                        <Form action={deleteZoomEntry}>
                          <input 
                            name="zoomId"
                            defaultValue={session.id}
                            type="text" 
                            aria-disabled 
                            hidden
                          />

                          <input 
                            name="entryType"
                            defaultValue={"sessions"}
                            type="text" 
                            aria-disabled 
                            hidden
                          />

                          <button
                            type="submit"
                            className="flex items-center gap-2 px-3 py-1 cursor-pointer border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                          >
                              <TrashIcon className="size-5"/>
                              Delete
                          </button>
                        </Form>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No sessions found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {activeTab === "recordings" && (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-700">Recording Name</th>
                  <th className="text-left p-4 font-medium text-gray-700">Date</th>
                  <th className="text-left p-4 font-medium text-gray-700">Duration</th>
                  <th className="text-left p-4 font-medium text-gray-700">Link</th>
                  <th className="text-left p-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recordings.length > 0 ? (
                  recordings.map((recording) => (
                    <tr key={recording.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{recording.name}</div>
                          {recording.description && (
                            <div className="text-sm text-gray-500">{recording.description}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">{formatDate(recording.date)}</td>
                      <td className="p-4">{recording.duration}</td>
                      <td className="p-4">
                        <a
                          href={recording.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          Watch Recording
                        </a>
                      </td>
                      <td className="p-4">
                        <Form action={deleteZoomEntry}>
                          <input 
                            name="zoomId"
                            defaultValue={recording.id}
                            type="text" 
                            aria-disabled 
                            hidden
                          />

                          <input 
                            name="entryType"
                            defaultValue={"recordings"}
                            type="text" 
                            aria-disabled 
                            hidden
                          />

                          <button
                            type="submit"
                            className="flex items-center gap-2 px-3 py-1 cursor-pointer border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                          >
                              <TrashIcon className="size-5"/>
                              Delete
                          </button>
                        </Form>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No recordings found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {
        error == ""
        ?
        null
        :
        <div className="w-full bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            <h1 className="font-bold block">Error</h1>
            <p className="text-sm mt-1">{error}</p>
        </div>
      }
    </div>
  )
}