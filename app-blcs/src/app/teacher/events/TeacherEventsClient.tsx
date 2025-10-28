"use client";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Event {
  eventId: string;
  date: string;
  time: string;
  name: string;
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

const pageLink = "/teacher/events/";

export default function TeacherEventsClient() {
  const router = useRouter();
  const [eventsData, setEventsData] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const itemsInTable = 8;

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/events`);
      
      if (!response.ok) {
        console.error(`Failed to fetch events: ${response.status}`);
        return;
      }

      const data: DynamoDBEvent[] = await response.json();
      console.log('Raw events data:', data);
      console.log('Raw data length:', data.length);
      
      // Filter only Details entries and transform data
      const detailsOnly = data.filter(item => {
        console.log('Checking item:', item.ID, 'METADATA:', item.METADATA);
        return item.METADATA === 'Details';
      });
      console.log('Details entries:', detailsOnly);
      console.log('Details entries length:', detailsOnly.length);
      
      const transformedData: Event[] = detailsOnly.map((item, index) => ({
        eventId: item.ID?.replace('Event::', '') || `unknown-${index}`,
        name: item.title || "Untitled Event",
        date: item.startDate || new Date().toISOString(),
        time: item.startDate || new Date().toISOString(),
        location: item.location || "TBD",
        desc: item.description || "",
      }));
      
      console.log('Transformed events:', transformedData);
      setEventsData(transformedData);
      setFilteredEvents(transformedData);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Pagination helpers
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

  // Search handler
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
        <h1 className="text-2xl font-bold">Events</h1>
        <div className="text-center">Loading events...</div>
      </div>
    );
  }

  // Calculate current page events
  const paginatedEvents = getPaginatedEvents(
    filteredEvents,
    itemsInTable,
    currentPage
  );
  console.log('Paginated events for display:', paginatedEvents);
  console.log('Current page:', currentPage, 'Items per page:', itemsInTable);

  return (
    <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <h1 className="text-2xl font-bold">Events</h1>

      <section className="flex flex-col justify-between flex-1">
        <main className="mb-3 sm:mb-4 lg:mb-5">
          {/* Search + Create */}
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

            <Link href="/teacher/events/create">
              <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-md transition cursor-pointer">
                Create New Event
              </button>
            </Link>
          </div>

          {/* Events Table */}
          <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300">
                <tr>
                  <th className="text-left p-2 px-4 w-80">Name</th>
                  <th className="text-left p-2 px-4 w-60">Date</th>
                  <th className="text-left p-2 px-4 w-60">Start Time</th>
                  <th className="text-left p-2 px-4 w-40">Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedEvents.length > 0 ? (
                  paginatedEvents.map((event) => {
                    const eventDate = dayjs(event.date);
                    const eventTime = event.time ? dayjs(event.time) : null;

                    return (
                      <tr
                        key={`${event.eventId}-${currentPage}`}
                        className="w-20 border-gray-100 transition-colors hover:bg-gray-50"
                      >
                        <td className="p-4">{event.name}</td>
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
                          {eventTime ? eventTime.format("h:mmA") : "N/A"}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => router.push(`${pageLink}details/${event.eventId}`)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm cursor-pointer"
                            >
                              View
                            </button>
                            <button
                              onClick={() => router.push(`${pageLink}${event.eventId}`)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-sm cursor-pointer"
                            >
                              Edit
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

        {/* Pagination */}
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