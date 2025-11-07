"use client";
import AdminSidebar from "@/components/admin/sidebar";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import { useState } from "react";
import Link from "next/link";

interface Event {
  eventId: string;
  date: string;
  time: string;
  name: string;
  location: string;
  desc: string;
  viewPermissions: string[];
}

interface EventsClientProps {
  eventsData: Event[];
}

const pageLink = "/admin/events/";

export default function EventsClient({ eventsData }: EventsClientProps) {
  const router = useRouter();
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(eventsData);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const itemsInTable = 8;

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

  // Calculate current page events
  const paginatedEvents = getPaginatedEvents(
    filteredEvents,
    itemsInTable,
    currentPage
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">
              Welcome, John
            </h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Events</h2>
        </div>

        {/* Dashboard Content */}
        <div className="flex flex-1 flex-col p-6 gap-3 sm:gap-4 lg:gap-5">
          <section className="flex flex-col justify-between flex-1">
            <main className="mb-3 sm:mb-4 lg:mb-5">
              {/* Search + Create */}
              <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
                <div className="relative flex-1">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />

                  <input
                    type="text"
                    placeholder="Search for Events..."
                    className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                </div>

                <Link href="/admin/events/create">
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
                      <th className="text-left p-2 px-4 w-40">Viewers</th>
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
                            className="w-20 border-gray-100 transition-colors"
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
                              <div className="flex flex-wrap gap-1">
                                {event.viewPermissions.map((permission) => (
                                  <span
                                    key={permission}
                                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                                  >
                                    {permission}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="p-4">
                              <button
                                onClick={() =>
                                  router.push(
                                    `${pageLink}${event.eventId.replace("Event::", "")}`
                                  )
                                }
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded cursor-pointer"
                              >
                                Edit
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-gray-500">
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
      </div>
    </div>
  );
}
