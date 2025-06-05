"use client";
import Image from "next/image";
import Link from "next/link";
import BLCSLogo from "../../../../public/Logo.svg";
import { useState } from "react";

// Create slugs for URLs
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

const navigation = [
  { name: "Home", href: "/guardian" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "./events" },
  { name: "Children", href: "/children" },
];

const events = [
  {
    name: "Dance Practice",
    date: "Wednesday, 9 April 2025",
    consent: "Yes",
  },
  {
    name: "Chess club",
    date: "Wednesday, 9 April 2025",
    consent: "No",
  },
];

export default function EventList() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="content-end justify-items-center min-h-screen">
      <header className="w-screen bg-emerald-900">
        <nav
          aria-label="Global"
          className="flex items-center justify-between lg:px- pt-4"
        >
          <div className="flex flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <Image
                priority
                src={BLCSLogo}
                alt="BLCS logo"
                width={200}
                height={40}
                className="float-left"
              />
            </a>
          </div>
          <div className="flex gap-x-12">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm/6 font-semibold text-white"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex flex-1 justify-end">
            <a href="#" className="text-sm/6 font-semibold text-white">
              Log in <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </nav>
      </header>

      <div className="w-max min-h-screen">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="pt-4 text-base font-semibold text-gray-900">
              Events
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              Announcements of news and events from our community.
            </p>

            <div className="mt-2 float-right">
              <input
                id="event"
                name="events"
                type="text"
                placeholder="Search for events"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
              />
            </div>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none"></div>
        </div>
        <div className="mt-8 flow-root">
          <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
              <div className="overflow-hidden shadow-sm ring-1 ring-black/5 sm:rounded-lg">
                <table className="w-100 divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                        Name
                      </th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Date
                      </th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Consent Given
                      </th>
                      <th className="py-3.5 pr-4 pl-3 sm:pr-6 text-right text-sm font-semibold text-gray-900">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredEvents.map((event) => (
                      <tr key={event.name}>
                        <td className="py-4 pr-3 pl-4 text-sm font-medium whitespace-nowrap text-gray-900 sm:pl-6">
                          {event.name}
                        </td>
                        <td className="px-3 py-4 text-sm whitespace-nowrap text-gray-500">
                          {event.date}
                        </td>
                        <td
                          className={`px-3 py-4 text-sm whitespace-nowrap text-white rounded ${
                            event.consent.toLowerCase() === "yes"
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        >
                          {event.consent}
                        </td>
                        <td className="py-4 pr-4 pl-3 text-right text-sm whitespace-nowrap sm:pr-6">
                          <Link
                            href={`/guardian/events/${slugify(event.name)}`}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
