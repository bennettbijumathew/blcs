// // Front end code with dummy data
// 'use client'

// import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline"
// import { redirect, RedirectType } from 'next/navigation'
// import dayjs, { Dayjs } from "dayjs"
// import { useState } from "react";
// import PageHeader from "@/components/teacher/page/header";

// interface Event {
//     id: string
//     date: Dayjs
//     name: string
// }

// const pageLink = "/teacher/events/"

// const events: Event[] = [
//     {
//         id: "LSN1",
//         date: dayjs().subtract(10, 'days').hour(7).minute(0),
//         name: 'Orientation Day',
//     },
//     {
//         id: "LSN2",
//         date: dayjs().subtract(9, 'days').hour(8).minute(30),
//         name: 'Hackathon',
//     },
//     {
//         id: "LSN3",
//         date: dayjs().subtract(8, 'days').hour(9).minute(10),
//         name: 'Career Fair',
//     },
//     {
//         id: "LSN4",
//         date: dayjs().subtract(7, 'days').hour(10).minute(30),
//         name: 'Guest Lecture: AI in Industry',
//     },
//     {
//         id: "LSN5",
//         date: dayjs().subtract(6, 'days').hour(11).minute(45),
//         name: 'Team Building Workshop',
//     },
//     {
//         id: "LSN6",
//         date: dayjs().subtract(5, 'days').hour(12).minute(0),
//         name: 'Semester Break Trip',
//     },
//     {
//         id: "LSN7",
//         date: dayjs().subtract(4, 'days').hour(13).minute(50),
//         name: 'Guest Lecture',
//     },
//     {
//         id: "LSN8",
//         date: dayjs().subtract(3, 'days').hour(14).minute(50),
//         name: 'Tech Expo',
//     },
//     {
//         id: "LSN9",
//         date: dayjs().subtract(2, 'days').hour(8).minute(30),
//         name: 'Exam Prep Seminar',
//     },
//     {
//         id: "LSN10",
//         date: dayjs().subtract(1, 'day').hour(9).minute(45),
//         name: 'Final Day of School',
//     }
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

// export default function TeacherClassEventsPage() {
//     const [eventsArray, setEventsArray] = useState<Event[]>(events);
    
//     // Variables for the pagination of the events table.
//     const [currentPage, setCurrentPage] = useState<number>(0);
//     const itemsInTable: number = 4;
    
//     return (
// 		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
//             <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
//                 <PageHeader title="Events"/>
            
//                 <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
//                     <main className="mb-3 sm:mb-4 lg:mb-5">
//                         <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
//                             <div className="content-center relative w-full">
//                                 <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
            
//                                 <input
//                                     type="text"
//                                     placeholder="Search for Events..."
//                                     className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
//                                     onChange={(e) => {
//                                         // Sets the array to items that have words that match items in the events array. 
//                                         setEventsArray(events.filter((event) => (
//                                             event.date.format('dddd MMMM D YYYY h:mmA').toLowerCase().includes(e.target.value.toLowerCase()) == true 
//                                             ||
//                                             event.name.toLowerCase().includes(e.target.value.toLowerCase()) == true
//                                         )))
//                                     }}
//                                 />
//                             </div>
//                         </div>

//                         <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
//                             <table className="w-full">
//                                 <thead className="bg-gray-100 border-b border-gray-300">
//                                     <tr>
//                                         <th className="text-left p-2 px-4 w-80">Name</th>
//                                         <th className="text-left p-2 px-4 w-60">Date</th>
//                                         <th className="text-left p-2 px-4 w-60">Timing</th>
//                                     </tr>
//                                 </thead>
                                    
//                                 <tbody>  
//                                     {getPaginatedEvents(eventsArray, itemsInTable, currentPage).length > 0
//                                     ?
//                                     // If the items in the pagniated events are greater than 0, show the full table 	
//                                     getPaginatedEvents(eventsArray, itemsInTable, currentPage).map((event) => (
//                                         <tr
//                                             key={event.id}
//                                             className="w-20 border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
//                                             onClick={() => redirect(`${pageLink}${event.id}`, RedirectType.push)}
//                                         >
//                                             <td className="p-4">{event.name}</td>
//                                             <td className="p-4">{event.date.format('dddd, MMMM D, YYYY')}</td>
//                                             <td className="p-4">{event.date.format('h:mmA')}</td>
//                                         </tr>
//                                     ))
//                                     :
//                                     // If the items are less than 0, show an indicator of an empty table. 
//                                     <tr>
//                                         <td colSpan={4} className="p-4 text-center text-gray-500">
//                                             No announcements to display.
//                                         </td>
//                                     </tr>

//                                     }
//                                 </tbody>
//                             </table>
//                         </div>
//                     </main>

//                     <div className="flex gap-4 justify-center pb-4 mt-3 sm:mt-4 lg:mt-5">
//                         <button
//                             onClick={() => setCurrentPage(currentPage - 1)}
//                             disabled={currentPage === 0}
//                             className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                             <ChevronLeftIcon className="w-4 h-4" />
//                         </button>
                        
//                         {
//                             // Gets the page amount, and turns it into an array (ie. 4 -> [0, 1, 2, 3, 4])
//                             [...Array(getPageAmount(eventsArray.length, itemsInTable)).keys()].map((page) => (
//                                 <button
//                                     key={page}
//                                     onClick={() => setCurrentPage(page)}
//                                     className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
//                                         currentPage === page
//                                         ? 
//                                         "bg-emerald-700 text-white hover:bg-green-800"
//                                         : 
//                                         "text-black border border-gray-300 hover:bg-gray-50"
//                                     }`
//                                 }>
//                                     {page + 1}
//                                 </button>
//                             ))
//                         }

//                         <button
//                             onClick={() => setCurrentPage(currentPage + 1)}
//                             disabled={currentPage + 1 === getPageAmount(eventsArray.length, itemsInTable) || getPageAmount(eventsArray.length, itemsInTable) === 0}
//                             className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                             <ChevronRightIcon className="w-4 h-4" />
//                         </button>
//                     </div>
//                 </section>
//             </div>
//         </div>
//     )
// }

// Backend to Frontend connection 
import Link from "next/link"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import dayjs from "dayjs"

interface Event {
  ID: string
  title: string
  name?: string
  startDate: string
  endDate: string
  description: string
  location: string
  viewers: string[]
  metadata: string
}

async function getEvents(): Promise<Event[]> {
  try {
    const response = await fetch("http://localhost:3000/teacher/events", {
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error("Failed to fetch events")
    }

    const events = await response.json()
    return events || []
  } catch (error) {
    console.error("Error fetching events:", error)
    return []
  }
}

export default async function TeacherEventsPage() {
  const events = await getEvents()

  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
      {/* Header */}
      <section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
        <div className="flex-1 content-center text-left">
          <h1 className="text-lg font-bold pb-2 sm:pb-0 lg:pb-0">Events - Teacher View</h1>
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
                </tr>
              </thead>

              <tbody>
                {events.length > 0 ? (
                  events.map((event, index) => (
                    <tr key={index} className="w-20 border-gray-100 hover:bg-gray-50 transition-colors">
                      <th scope="row" className="p-4 text-left">
                        <Link
                          href={`/teacher/events/${event.ID}`}
                          className="hover:underline cursor-pointer font-normal"
                        >
                          {event.title || event.name || "No Title"}
                        </Link>
                      </th>

                      <td className="p-4 text-left">
                        {event.startDate
                          ? (() => {
                              const timestamp = typeof event.startDate === "string" ? event.startDate : ""
                              const numericTimestamp = Number.parseInt(timestamp)
                              return !isNaN(numericTimestamp)
                                ? dayjs.unix(numericTimestamp).format("DD/MM/YYYY")
                                : "Invalid Date"
                            })()
                          : "No Date"}
                      </td>

                      <td className="p-4 text-left">{event.location || "No Location"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="p-4 text-center text-gray-500">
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