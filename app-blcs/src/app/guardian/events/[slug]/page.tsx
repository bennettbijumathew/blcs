"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Suspense, useEffect, useState } from "react"
import dayjs from "dayjs"

interface EventDetail {
  ID: string
  title: string
  startDate: string
  endDate: string
  description: string
  location: string
  viewers: string[]
  DATA: string
}

function EventContent() {
  const searchParams = useSearchParams()
  const eventName = searchParams.get("name") || "Untitled Event"
  const eventId = searchParams.get("eventId") || ""
  const [eventDetail, setEventDetail] = useState<EventDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEventDetail = async () => {
      if (!eventId) {
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`http://localhost:3000/guardian/events/${eventId}`)
        if (response.ok) {
          const event = await response.json()
          setEventDetail(event)
        }
      } catch (error) {
        console.error("Error fetching event detail:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEventDetail()
  }, [eventId])

  if (loading) {
    return <div className="m-5">Loading Event Details...</div>
  }

  return (
    <>
      <section className="flex h-fit sm:h-20 lg:h-24 mb-0 sm:mb-0 lg:mb-0 m-3 sm:m-4 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
        <div className="flex-1 content-center text-left">
          <h1 className="font-bold text-lg">{eventDetail?.title || eventName}</h1>
        </div>
      </section>

      <section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
        <div className="flex-1 text-left">
          <h1 className="font-bold">Event Description</h1>
          <p>{eventDetail?.description || "No description available for this event."}</p>

          <h1 className="font-bold pt-4">Date:</h1>
          <p>
            {eventDetail?.startDate
              ? dayjs.unix(Number.parseInt(eventDetail.startDate)).format("dddd, DD MMMM YYYY")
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

export default function EventPage() {
  return (
    <Suspense fallback={<div>Loading Event...</div>}>
      <EventContent />
    </Suspense>
  )
}
