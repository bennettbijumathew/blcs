import Link from "next/link"
import { notFound } from "next/navigation"
import dayjs from "dayjs"

interface EventDetail {
  eventId: string
  title: string
  startDate: string
  endDate: string
  description: string
  location: string
  viewers: string[]
  metadata: string
}

interface EventPageProps {
  params: { eventId: string }
}

async function getEventDetail(eventId: string): Promise<EventDetail | null> {
  try {
    const response = await fetch(`http://localhost:3000/guardian/events/events/${(eventId)}`, {
      cache: "no-store",
    })

    if (!response.ok) {
      console.error("Failed to fetch event:", response.status, response.statusText)
      return null
    }

    const event = await response.json()
    return event || null
  } catch (error) {
    console.error("Error fetching event detail:", error)
    return null
  }
}

export default async function EventPage({ params }: EventPageProps) {
  const { eventId } = params

  if (!eventId) {
    notFound()
  }

  const eventDetail = await getEventDetail(eventId)

  if (!eventDetail) {
    notFound()
  }

  return (
    <>
      <section className="flex h-fit sm:h-20 lg:h-24 mb-0 sm:mb-0 lg:mb-0 m-3 sm:m-4 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
        <div className="flex-1 content-center text-left">
          <h1 className="font-bold text-lg">{eventDetail?.title || "Untitled Event"}</h1>
        </div>
      </section>

      <section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
        <div className="flex-1 text-left">
          <h1 className="font-bold">Event Description</h1>
          <p>{eventDetail?.description || "No description available for this event."}</p>

          <h1 className="font-bold pt-4">Date:</h1>
          <p>
            {eventDetail?.startDate
              ? (() => {
                  const timestamp = typeof eventDetail.startDate === "string" ? eventDetail.startDate : ""
                  const numericTimestamp = Number.parseInt(timestamp)
                  return !isNaN(numericTimestamp)
                    ? dayjs.unix(numericTimestamp).format("dddd, DD MMMM YYYY")
                    : "Invalid Date"
                })()
              : "Date not available"}
          </p>

          <h1 className="font-bold pt-4">Location:</h1>
          <p>{eventDetail?.location || "Location not specified"}</p>

          {eventDetail?.viewers && eventDetail.viewers.length > 0 && (
            <>
              <h1 className="font-bold pt-4">Target Audience:</h1>
              <p>{eventDetail.viewers.join(", ")}</p>
            </>
          )}
        </div>
      </section>

      <div className="flex justify-between m-3 sm:m-4 lg:m-5">
        <div className="bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
          <Link href="/guardian/events">Return to Event List</Link>
        </div>

        <div className="bg-yellow-200 text-black py-2 px-4 rounded-xl border border-gray-400">
          Consent Status: Pending
        </div>
      </div>
    </>
  )
}