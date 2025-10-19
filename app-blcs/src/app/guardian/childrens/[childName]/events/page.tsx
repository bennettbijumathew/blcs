// // Frontend Code with Dummy Data
// "use client";
// import Link from "next/link";
// import { useState } from "react";

// // Create slugs for URLs
// const slugify = (text: string) =>
//   text
//     .toLowerCase()
//     .replace(/\s+/g, "-")
//     .replace(/[^\w-]+/g, "");

// const events = [
//   {
//     name: "Dance Practice",
//     date: "Wednesday, 9 April 2025",
//     consent: "Yes",
//   },
//   {
//     name: "Chess Club",
//     date: "Wednesday, 9 April 2025",
//     consent: "No",
//   },
//   {
//     name: "Cultural Dress Day",
//     date: "Friday, 18 April 2025",
//     consent: "Yes",
//   },
//   {
//     name: "Parent-Teacher Meeting",
//     date: "Saturday, 19 April 2025",
//     consent: "No",
//   },
//   {
//     name: "Art Workshop",
//     date: "Monday, 21 April 2025",
//     consent: "Yes",
//   },
//   {
//     name: "Language Recital",
//     date: "Thursday, 24 April 2025",
//     consent: "Yes",
//   },
//   {
//     name: "Excursion to Cultural Centre",
//     date: "Tuesday, 29 April 2025",
//     consent: "Yes",
//   },
// ];

// export default function EventList() {
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredEvents = events.filter((event) =>
//     event.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="w-max min-h-screen p-6">
//       <div className="flex sm:items-center">
//         <div className="sm:flex-auto">
//           <div className="mt-2 flex items-center justify-between gap-4">
//             <div>
//               <h1 className="text-2xl font-semibold text-gray-900">Events</h1>
//               <p className="text-md text-gray-700">
//                 Announcements of news and events from our community.
//               </p>
//             </div>

//             <input
//               id="event"
//               name="events"
//               type="text"
//               placeholder="Search for events"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="block rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 
//                   -outline-offset-1 outline-gray-300 placeholder:text-gray-400 
//                   focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
//             />
//           </div>
//         </div>
//       </div>

//       <div className="mt-8 flow-root">
//         <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
//           <div className="inline-block min-w-screen py-2 align-middle sm:px-6 lg:px-8">
//             <div className="overflow-hidden shadow-sm ring-1 ring-black/5 sm:rounded-lg">
//               <table className="min-w-full divide-y divide-gray-300">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6">
//                       Name
//                     </th>
//                     <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
//                       Date
//                     </th>
//                     <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
//                       Consent Given
//                     </th>
//                     <th className="py-3.5 pr-4 pl-3 text-right text-sm font-semibold text-gray-900 sm:pr-6">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200 bg-white">
//                   {filteredEvents.map((event) => (
//                     <tr key={event.name}>
//                       <td className="whitespace-nowrap py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:pl-6">
//                         {event.name}
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
//                         {event.date}
//                       </td>
//                       <td
//                         className={` text-center whitespace-nowrap px-3 py-4 text-sm  text-gray-900  ${
//                           event.consent.toLowerCase() === "yes"
//                             ? "bg-green-200"
//                             : "bg-red-200"
//                         }`}
//                       >
//                         {event.consent}
//                       </td>
//                       <td className="whitespace-nowrap py-4 pr-4 pl-3 text-right text-sm sm:pr-6">
//                         <Link
//                           href={`/guardian/events/${slugify(event.name)}`}
//                           className="text-indigo-600 hover:text-indigo-900"
//                         >
//                           View Details
//                         </Link>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// Frontend to Backend connection 
import Link from "next/link"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import ConsentButton from "@/components/guardian/common/consent-button"
import dayjs from "dayjs"
import { cookies } from "next/headers"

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

async function getEvents(selectedChildId: string): Promise<Event[]> {
  try {
    const response = await fetch(`http://localhost:3000/guardian/events/child-specific/${selectedChildId}`, {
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

export default async function GuardianEventsPage() {
  const cookieStore = await cookies()
  const selectedChildId = cookieStore.get("selectedChildId")?.value

  if (!selectedChildId) {
    return (
      <div className="p-6 text-center text-gray-600">
        No child selected. Please choose a child first.
      </div>
    )
  }
  const events = await getEvents(selectedChildId)

  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
      {/* Header */}
      <section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
        <div className="flex-1 content-center text-left">
          <h1 className="text-lg font-bold pb-2 sm:pb-0 lg:pb-0">Events - Guardian Consent</h1>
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
                  <th className="text-left p-2 px-4 w-60">Consent</th>
                </tr>
              </thead>

              <tbody>
                {events.length > 0 ? (
                  events.map((event, index) => (
                    <tr key={index} className="w-20 border-gray-100 hover:bg-gray-50 transition-colors">
                      <th scope="row" className="p-4 text-left">
                        <Link
                          href={`/guardian/childrens/${selectedChildId}/events/${event.ID}`}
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

                      <td className="p-4 text-left">
                        <ConsentButton eventId={event.ID || ""} currentConsent="Pending" />
                      </td>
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
