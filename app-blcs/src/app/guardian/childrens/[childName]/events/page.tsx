"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";

// Frontend to Backend connection 
import ConsentButton from "@/components/guardian/common/consent-button"
// import { cookies } from "next/headers" // Commented out - not used in client component

interface Event {
  eventId: string;
  name: string;
  date: string;
  location: string;
  desc: string;
}

interface DynamoDBEvent {
  ID: string;
  METADATA: string;
  title?: string;
  startDate?: string;
  location?: string;
  description?: string;
}

// Commented out incomplete server function
// async function getEvents(selectedChildId: string): Promise<Event[]> {
//   try {
//     const response = await fetch(`http://localhost:3000/guardian/events/child-specific/${selectedChildId}`, {
//       cache: "no-store",
//     })
//     // Missing implementation
//   } catch (error) {
//     return [];
//   }
// }

interface Consent {
  eventId: string;
  status: "Pending" | "Approved" | "Declined";
}

export default function GuardianEventsPage() {
  const [eventsData, setEventsData] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [consents, setConsents] = useState<Consent[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const itemsInTable = 8;



  const fetchEventsAndConsents = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/guardian/events`);
      
      if (!response.ok) {
        console.error(`Failed to fetch events: ${response.status}`);
        return;
      }

      const data = await response.json();
      
      // Filter Details entries for events
      const detailsOnly = data.filter((item: any) => item.METADATA === 'Details');
      const transformedData: Event[] = detailsOnly.map((item: any, index: number) => ({
        eventId: item.ID?.replace('Event::', '') || `unknown-${index}`,
        name: item.title || "Untitled Event",
        date: item.startDate || new Date().toISOString(),
        location: item.location || "TBD",
        desc: item.description || "",
      }));
      
      // Filter Attendees entries for consents
      const attendeesOnly = data.filter((item: any) => item.METADATA?.startsWith('Attendees::'));
      const consentData: Consent[] = attendeesOnly.map((item: any) => ({
        eventId: item.ID?.replace('Event::', '') || '',
        status: item.consentGiven === true ? "Approved" : item.consentGiven === false ? "Declined" : "Pending"
      }));
      
      setEventsData(transformedData);
      setFilteredEvents(transformedData);
      setConsents(consentData);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventsAndConsents();
  }, []);

  const updateConsent = async (eventId: string, status: "Approved" | "Declined") => {
    // Update local state immediately for UI responsiveness
    setConsents(prev => {
      const existing = prev.find(c => c.eventId === eventId);
      if (existing) {
        return prev.map(c => c.eventId === eventId ? { ...c, status } : c);
      }
      return [...prev, { eventId, status }];
    });
    
    // Save to events table via API (creates/updates Attendees entry)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/guardian/events/Event::${eventId}/consent`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          consentGiven: status === "Approved",
          guardianId: "Guardian::2" // This should be the actual guardian ID from session
        })
      });
      
      if (!response.ok) {
        console.error("Failed to save consent to database:", response.status);
      }
    } catch (error) {
      console.error("Error saving consent to database:", error);
    }
  };

  const getConsentStatus = (eventId: string) => {
    return consents.find(c => c.eventId === eventId)?.status || "Pending";
  };

  const getPageAmount = (itemAmount: number, itemsPerPage: number) =>
    Math.ceil(itemAmount / itemsPerPage);

  const getPaginatedEvents = (
    array: Event[],
    itemsPerPage: number,
    currentPage: number
  ) => {
    if (itemsPerPage >= array.length) return array;
    if (
      currentPage > getPageAmount(array.length, itemsPerPage) ||
      currentPage < 0
    )
      return [];
    return array.slice(
      currentPage * itemsPerPage,
      currentPage * itemsPerPage + itemsPerPage
    );
  };

  const handleSearch = (query: string) => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery === "") {
      setFilteredEvents(eventsData);
    } else {
      const filtered = eventsData.filter(
        (event) =>
          event.name.toLowerCase().includes(lowerQuery) ||
          dayjs(event.date)
            .format("dddd MMMM D YYYY")
            .toLowerCase()
            .includes(lowerQuery)
      );
      setFilteredEvents(filtered);
    }
    setCurrentPage(0);
  };

  if (loading) {
    return (
      <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
        <h1 className="text-2xl font-bold">Events - Guardian Consent</h1>
        <div className="text-center">Loading events...</div>
      </div>
    );
  }

  const paginatedEvents = getPaginatedEvents(
    filteredEvents,
    itemsInTable,
    currentPage
  );

  // Commented out server component version
  // export default async function GuardianEventsPage() {
  //   const cookieStore = await cookies()
  //   const selectedChildId = cookieStore.get("selectedChildId")?.value
  // 
  //   if (!selectedChildId) {
  //     return (
  //       <div className="p-6 text-center text-gray-600">
  //         No child selected. Please choose a child first.
  //       </div>
  //     )
  //   }
  //   const events = await getEvents(selectedChildId)

  return (
    <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <h1 className="text-2xl font-bold">Events - Guardian Consent</h1>

      <section className="flex flex-col justify-between flex-1">
        <main className="mb-3 sm:mb-4 lg:mb-5">
          <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
              <input
                type="text"
                placeholder="Search for Events..."
                className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent w-full"
                onChange={(e) => handleSearch(e.target.value)}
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
                  <th className="text-left p-2 px-4 w-40">Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedEvents.length > 0 ? (
                  paginatedEvents.map((event) => {
                    const eventDate = dayjs(event.date);
                    const consentStatus = getConsentStatus(event.eventId);

                    return (
                      <tr
                        key={`${event.eventId}-${currentPage}`}
                        className="w-20 border-gray-100 transition-colors hover:bg-gray-50"
                      >
                        <td className="p-4">
                          <Link
                            href={`/guardian/events/${event.eventId}`}
                            className="hover:underline cursor-pointer text-blue-600"
                          >
                            {event.name}
                          </Link>
                        </td>
                        <td className="p-4 flex flex-col gap-1">
                          {eventDate.format("dddd, MMMM D, YYYY")}
                          <span
                            className={`inline-block px-1 py-1 rounded text-white text-sm text-center w-[80px] ${
                              eventDate.isAfter(dayjs(), "day")
                                ? "bg-green-600"
                                : "bg-red-600"
                            }`}
                          >
                            {eventDate.isAfter(dayjs(), "day")
                              ? "Upcoming"
                              : "Previous"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-sm ${
                            consentStatus === "Approved" ? "bg-green-100 text-green-800" :
                            consentStatus === "Declined" ? "bg-red-100 text-red-800" :
                            "bg-yellow-100 text-yellow-800"
                          }`}>
                            {consentStatus}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateConsent(event.eventId, "Approved")}
                              className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-sm"
                              disabled={consentStatus === "Approved"}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateConsent(event.eventId, "Declined")}
                              className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
                              disabled={consentStatus === "Declined"}
                            >
                              Decline
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  }), MMMM D, YYYY")}
                          <span
                            className={`inline-block px-1 py-1 rounded text-white text-sm text-center w-[80px] ${
                              eventDate.isAfter(dayjs(), "day")
                                ? "bg-green-600"
                                : "bg-red-600"
                            }`}
                          >
                            {eventDate.isAfter(dayjs(), "day")
                              ? "Upcoming"
                              : "Previous"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-sm ${
                            consentStatus === "Approved" ? "bg-green-100 text-green-800" :
                            consentStatus === "Declined" ? "bg-red-100 text-red-800" :
                            "bg-yellow-100 text-yellow-800"
                          }`}>
                            {consentStatus}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateConsent(event.eventId, "Approved")}
                              className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-sm"
                              disabled={consentStatus === "Approved"}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateConsent(event.eventId, "Declined")}
                              className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
                              disabled={consentStatus === "Declined"}
                            >
                              Decline
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      No events to display.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>

        <div className="flex gap-4 justify-center pb-4 mt-3 sm:mt-4 lg:mt-5">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 0}
            className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          {[...Array(getPageAmount(filteredEvents.length, itemsInTable)).keys()].map(
            (page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                  currentPage === page
                    ? "bg-emerald-700 text-white hover:bg-green-800"
                    : "text-black border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {page + 1}
              </button>
            )
          )}

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={
              currentPage + 1 ===
                getPageAmount(filteredEvents.length, itemsInTable) ||
              getPageAmount(filteredEvents.length, itemsInTable) === 0
            }
            className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}