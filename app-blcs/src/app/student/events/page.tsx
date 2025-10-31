// // Frontend With Dummy Data
// 'use client'

// import Link from "next/link";
// import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
// import dayjs, { Dayjs } from "dayjs"
// import { useState } from "react";


// interface Event {
//     name: string
//     date: Dayjs
//     consent: string
// }

// // These variables are temporary data structures that are used throughout the website.

// const events: Event[] = [
// 	{ name: 'Orientation Day', date: dayjs().subtract(10, 'days').hour(7).minute(0), consent: "Yes" },
// 	{ name: 'Hackathon', date: dayjs().subtract(9, 'days').hour(8).minute(30), consent: "No" },
// 	{ name: 'Career Fair', date: dayjs().subtract(8, 'days').hour(9).minute(10), consent: "Yes" },
// 	{ name: 'Guest Lecture: AI in Industry', date: dayjs().subtract(7, 'days').hour(10).minute(30), consent: "Yes" },
// 	{ name: 'Team Building Workshop', date: dayjs().subtract(6, 'days').hour(11).minute(45), consent: "No" },
// 	{ name: 'Semester Break Trip', date: dayjs().subtract(5, 'days').hour(12).minute(0), consent: "Yes" },
// 	{ name: 'Guest Lecture', date: dayjs().subtract(4, 'days').hour(13).minute(50), consent: "Yes" },
// 	{ name: 'Tech Expo', date: dayjs().subtract(3, 'days').hour(14).minute(50), consent: "Yes" },
// 	{ name: 'Exam Prep Seminar', date: dayjs().subtract(2, 'days').hour(8).minute(30), consent: "No" },
// ];  

// // This function is used to get the page amount for the pagination table. 
// const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
//     return Math.ceil(itemAmount / itemsPerPage); 
// }

// // This function is used to get pagniated verison of the events array.
// const getPaginatedEvents = (array: Event[], itemsPerPage: number, currentPage: number) => {
//     // Returns the array in its current form if there are more item slots than items of events.
//     if (itemsPerPage >= array.length) {
//         return array;
//     }

//     // Returns an empty array, if the currentPage is outside the range of the page amount.
//     if (currentPage > getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
//         return [];
//     }  
    
//     // Returns a slice of array, that holds the items in the current page 
//     return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage);
// }

// export default function EventsList() {

//     const [eventsArray, setEventsArray] = useState<Event[]>(events);
//         // Variables for the pagination of the events table.
//     const [currentPage, setCurrentPage] = useState<number>(0);
//     const itemsInTable: number = 4;

// 	return (
//         <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
//             {/* Header */}
// 			<section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
// 				<div className="flex-1 content-center text-left">
// 					<h1 className="text-lg font-bold pb-2 sm:pb-0 lg:pb-0"> 
// 						Events
// 					</h1>
// 				</div>
// 			</section>

//             <div className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
//                 <main className="mb-3 sm:mb-4 lg:mb-5">
//                 <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
//                     <div className="content-center relative w-full">
//                         <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
    
//                         <input
//                             type="text"
//                             placeholder="Search for Events..."
//                             className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
//                             onChange={(e) => {
//                                 // Sets the array to items that have words that match items in the events array. 
//                                 setEventsArray(events.filter((event) => (
//                                     event.date.format('dddd MMMM D YYYY h:mmA').toLowerCase().includes(e.target.value.toLowerCase()) == true 
//                                     ||
//                                     event.name.toLowerCase().includes(e.target.value.toLowerCase()) == true
//                                 )))
//                             }}
//                         />
//                     </div>
//                 </div>
//                 <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
//                     <table className="w-full">
//                         <thead className="bg-gray-100 border-b border-gray-300">
//                            <tr>
//                                 <th className="text-left p-2 px-4 w-80">Event Name</th>
//                                 <th className="text-left p-2 px-4 w-60">Date</th>
//                                 <th className="text-left p-2 px-4 w-60">Consent</th>
//                             </tr>
//                         </thead>
                        
//                         <tbody>
//                             {getPaginatedEvents(eventsArray, itemsInTable, currentPage).length > 0
//                                 ?
//                                 getPaginatedEvents(eventsArray, itemsInTable, currentPage).map((row, index) => (
//                                     <tr key={index} className="w-20 border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
//                                         <th scope="row" className="p-4 text-left">
//                                             <Link href={`/student/events/event?name=${encodeURIComponent(row.name)}&consent=${encodeURIComponent(row.consent)}`} className="hover:underline cursor-pointer font-normal">
//                                                 {row.name}
//                                             </Link>
//                                         </th>
                                        
//                                         <td className="p-4 text-left">
//                                             {row.date.format('dddd, MMMM D, YYYY')}
//                                         </td>

//                                         <td className={`p-4 text-left ${row.consent === "Yes" ? "bg-green-200" : row.consent === "No" ? "bg-red-200" : ""}`}>
//                                             {row.consent}
//                                         </td>
//                                     </tr>
//                                 ))
//                                 :
//                                 <tr>
//                                     <td colSpan={3} className="p-4 text-center text-gray-500">
//                                         No announcements to display.
//                                     </td>
//                                 </tr>
//                                 }
//                         </tbody>
//                     </table>
//                 </div>
//                 </main>
//             </div>

//             <div className="flex gap-4 justify-center pb-4 mt-3 sm:mt-4 lg:mt-5">
//                 <button
//                     onClick={() => setCurrentPage(currentPage - 1)}
//                     disabled={currentPage === 0}
//                     className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                     <ChevronLeftIcon className="w-4 h-4" />
//                 </button>
                
//                 {
//                     // Gets the page amount, and turns it into an array (ie. 4 -> [0, 1, 2, 3, 4])
//                     [...Array(getPageAmount(eventsArray.length, itemsInTable)).keys()].map((page) => (
//                         <button
//                             key={page}
//                             onClick={() => setCurrentPage(page)}
//                             className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
//                                 currentPage === page
//                                 ? 
//                                 "bg-emerald-700 text-white hover:bg-green-800"
//                                 : 
//                                 "text-black border border-gray-300 hover:bg-gray-50"
//                             }`
//                         }>
//                             {page + 1}
//                         </button>
//                     ))
//                 }

//                 <button
//                     onClick={() => setCurrentPage(currentPage + 1)}
//                     disabled={currentPage + 1 === getPageAmount(eventsArray.length, itemsInTable) || getPageAmount(eventsArray.length, itemsInTable) === 0}
//                     className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                     <ChevronRightIcon className="w-4 h-4" />
//                 </button>
//             </div>

//         </div>
//     )
// }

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
        const response = await fetch("http://localhost:3000/teacher/events", {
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
                        {event.startDate
                          ? (() => {
                              // Handle DynamoDB string format by extracting the actual timestamp
                              const timestamp = typeof event.startDate === "string" ? event.startDate : ""
                              const numericTimestamp = Number.parseInt(timestamp)
                              return !isNaN(numericTimestamp)
                                ? dayjs.unix(numericTimestamp).format("DD/MM/YYYY")
                                : "Invalid Date"
                            })()
                          : "No Date"}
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