"use client"

import Link from "next/link"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import dayjs from "dayjs"
import { useState, useEffect } from "react"
import Cookies from "js-cookie"

interface Event {
  ID: string
  title: string
  name?: string
  startDate: string
  endDate: string
  description: string
  location: string
  viewers: string[]
  METADATA: string
  consentStatus?: "Pending" | "Approved" | "Declined"
}

export default function StudentEventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [studentId, setStudentId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get student ID from URL or cookies
    const pathSegments = window.location.pathname.split('/')
    if (pathSegments[1] === 'student' && pathSegments[2] === 'events') {
      // For /student/events, get from cookies or session
      const cookieStudentId = Cookies.get('selectedChildId') || Cookies.get('studentId')
      setStudentId(cookieStudentId || 'Student::5') // fallback for testing
    } else {
      // For other URL patterns
      const currentStudentId = pathSegments[2]
      setStudentId(currentStudentId)
    }
  }, [])

  useEffect(() => {
    if (!studentId) return

    const fetchEventsWithConsent = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/student/events`, {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Failed to fetch events")
        }

        const data = await response.json()
        
        // Filter Details entries for events
        const detailsOnly = data.filter((item: any) => item.METADATA === 'Details')
        
        // Filter Attendees entries for consents (all consent records)
        const attendeesOnly = data.filter((item: any) => 
          item.METADATA?.startsWith('Attendees::')
        )
        
        // Show all events with their consent status
        const eventsWithConsent = detailsOnly.map((event: any) => {
          const eventId = event.ID?.replace('Event::', '')
          const consent = attendeesOnly.find((attendee: any) => 
            attendee.ID?.replace('Event::', '') === eventId
          )
          
          return {
            ...event,
            consentStatus: consent?.consentGiven === true ? "Approved" : 
                          consent?.consentGiven === false ? "Declined" : "Pending"
          }
        })
        
        setEvents(eventsWithConsent || [])
      } catch (error) {
        console.error("Error fetching events:", error)
        setEvents([])
      } finally {
        setLoading(false)
      }
    }

    fetchEventsWithConsent()
  }, [studentId])

  if (loading) {
    return (
      <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
        <div className="text-center">Loading events...</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
      {/* Header */}
      <section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
        <div className="flex-1 content-center text-left">
          <h1 className="text-lg font-bold pb-2 sm:pb-0 lg:pb-0">Events - Student View</h1>
        </div>
      </section>

      <div className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
        <main className="mb-3 sm:mb-4 lg:mb-5">
          <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
            <div className="content-center relative w-full">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
              <input
                type="text"
                placeholder="Search for Events..."
                className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
              />
            </div>
          </div>

          <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300">
                <tr>
                  <th className="text-left p-2 px-4 w-80">Event Name</th>
                  <th className="text-left p-2 px-4 w-60">Date</th>
                  <th className="text-left p-2 px-4 w-60">Location</th>
                  <th className="text-left p-2 px-4 w-60">Guardian Consent</th>
                </tr>
              </thead>

              <tbody>
                {events.length > 0 ? (
                  events.map((event, index) => (
                    <tr key={index} className="w-20 border-gray-100 hover:bg-gray-50 transition-colors">
                      <th scope="row" className="p-4 text-left">
                        <Link
                          href={`/student/events/${event.ID}`}
                          className="hover:underline cursor-pointer font-normal"
                        >
                          {event.title || event.name || "No Title"}
                        </Link>
                      </th>

                      <td className="p-4 text-left">
                        {(() => {
                          // Debug: log the raw startDate value
                          console.log('Raw startDate:', event.startDate, 'Type:', typeof event.startDate)
                          
                          if (!event.startDate || event.startDate === "0" || event.startDate === 0) {
                            return "No Date Set"
                          }
                          
                          const timestamp = typeof event.startDate === "string" ? event.startDate : String(event.startDate)
                          const numericTimestamp = Number(timestamp)
                          
                          if (!isNaN(numericTimestamp) && numericTimestamp > 0) {
                            // If timestamp is in seconds (Unix), convert to milliseconds
                            const date = numericTimestamp < 10000000000 
                              ? dayjs.unix(numericTimestamp) 
                              : dayjs(numericTimestamp)
                            return date.format("DD/MM/YYYY")
                          }
                          
                          // Try parsing as ISO string
                          const isoDate = dayjs(event.startDate)
                          return isoDate.isValid() ? isoDate.format("DD/MM/YYYY") : "Invalid Date"
                        })()}
                      </td>

                      <td className="p-4 text-left">{event.location || "No Location"}</td>
                      
                      <td className="p-4 text-left">
                        <span className={`px-2 py-1 rounded text-sm ${
                          event.consentStatus === "Approved" ? "bg-green-100 text-green-800" :
                          event.consentStatus === "Declined" ? "bg-red-100 text-red-800" :
                          "bg-yellow-100 text-yellow-800"
                        }`}>
                          {event.consentStatus || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      No events found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}