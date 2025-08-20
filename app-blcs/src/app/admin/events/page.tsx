'use client'
import AdminSidebar from "@/components/admin/sidebar";

import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType } from 'next/navigation'
import dayjs, { Dayjs } from "dayjs"
import { useState } from "react";
import Link from "next/link";

interface Event {
    id: string
    date: Dayjs
    name: string
    location: string
    desc: string
    attendees: {
        firstName: string,
        lastName: string,
        role: "Teacher" | "Caregiver" | "Staff - Other"
    }[];
}

const pageLink = "/admin/events/"

export const events: Event[] = [
    {
        id: "LSN1",
        date: dayjs().add(4, 'days').hour(7).minute(0),
        name: 'Orientation Day',
        location: 'Jackson River',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "John", lastName: "Appleseed", role: "Teacher"},
            { firstName: "Luke", lastName: "Skywalker", role: "Caregiver"},
          ]
    },
    {
        id: "LSN2",
        date: dayjs().subtract(9, 'days').hour(8).minute(30),
        name: 'Hackathon',
        location: 'Lorey Street',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Leia", lastName: "Organa", role: "Staff - Other"},
            { firstName: "Bruce", lastName: "Wayne", role: "Teacher" },
          ]
    },
    {
        id: "LSN3",
        date: dayjs().subtract(8, 'days').hour(9).minute(10),
        name: 'Career Fair',
        location: 'Barmuda Street',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Clark", lastName: "Kent", role: "Staff - Other" },
            { firstName: "Diana", lastName: "Prince", role: "Caregiver" },
          ]
    },
    {
        id: "LSN4",
        date: dayjs().add(7, 'days').hour(10).minute(30),
        name: 'Guest Lecture: AI in Industry',
        location: 'Hawthorn',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
          { firstName: "Peter", lastName: "Parker", role: "Teacher" },
          { firstName: "Tony", lastName: "Stark", role: "Staff - Other" },
          ]
    },
    {
        id: "LSN5",
        date: dayjs().add(6, 'days').hour(11).minute(45),
        name: 'Team Building Workshop',
        location: 'Mornington Avenue',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Natasha", lastName: "Romanoff", role: "Caregiver" },
            { firstName: "Steve", lastName: "Rogers", role: "Teacher" },
          ]
    },
    {
        id: "LSN6",
        date: dayjs().subtract(5, 'days').hour(12).minute(0),
        name: 'Semester Break Trip',
        location: 'Bronwood Building',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Barry", lastName: "Allen", role: "Teacher" },
            { firstName: "Arthur", lastName: "Curry", role: "Caregiver" },
          ]
    },
    {
        id: "LSN7",
        date: dayjs().add(4, 'days').hour(13).minute(50),
        name: 'Guest Lecture',
        location: 'Buenos Aires',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Hal", lastName: "Jordan", role: "Staff - Other" },
            { firstName: "Victor", lastName: "Stone", role: "Teacher" },
          ]
    },
    {
        id: "LSN8",
        date: dayjs().subtract(3, 'days').hour(14).minute(50),
        name: 'Tech Expo',
        location: 'Strasburg',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Shuri", lastName: "Okoye", role: "Caregiver" },
            { firstName: "T'Challa", lastName: "Black Panther", role: "Staff - Other" },
          ]
    },
    {
        id: "LSN9",
        date: dayjs().subtract(2, 'days').hour(8).minute(30),
        name: 'Exam Prep Seminar',
        location: 'Christchurch',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Wanda", lastName: "Maximoff", role: "Teacher" },
            { firstName: "Stephen", lastName: "Strange", role: "Staff - Other" },
          ]
    },
    {
        id: "LSN10",
        date: dayjs().subtract(1, 'day').hour(9).minute(45),
        name: 'Final Day of School',
        location: 'Fort Wood',
        desc: 'Lorem ipsum dolor sit amet.',
        attendees:[
            { firstName: "Sam", lastName: "Wilson", role: "Caregiver" },
            { firstName: "Bucky", lastName: "Barnes", role: "Teacher" },
          ]
    }
];

// This function is used to get the page amount for the pagination table. 
const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage); 
}

// This function is used to get pagniated verison of the events array.
const getPaginatedEvents = (array: Event[], itemsPerPage: number, currentPage: number) => {
    // Returns the array in its current form if there are more item slots than items of events.
    if (itemsPerPage >= array.length) {
        return array;
    }

    // Returns an empty array, if the currentPage is outside the range of the page amount.
    if (currentPage > getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
        return [];
    }  
    
    // Returns a slice of array, that holds the items in the current page 
    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage);
}




export default function AdminEventsList() {
    const [eventsArray, setEventsArray] = useState<Event[]>(events);

    // Variables for the pagination of the events table.
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 8;

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            
            {/* Main Content */}
            <div className="flex-1">
                {/* Header */}
                <div className="bg-white border-b border-gray-200 px-6 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-semibold text-gray-900">Welcome, John</h1>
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
                    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
                        <section className="flex flex-col justify-between flex-1">
                            <main className="mb-3 sm:mb-4 lg:mb-5">
                                <div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
                                    <div className="relative flex-1">
                                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
                    
                                        <input
                                            type="text"
                                            placeholder="Search for Events..."
                                            className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                                            onChange={(e) => {
                                                // Sets the array to items that have words that match items in the events array. 
                                                setEventsArray(events.filter((event) => (
                                                    event.date.format('dddd MMMM D YYYY h:mmA').toLowerCase().includes(e.target.value.toLowerCase()) == true 
                                                    ||
                                                    event.name.toLowerCase().includes(e.target.value.toLowerCase()) == true
                                                )))
                                            }}
                                        />
                                    </div>

                                    <Link href="/admin/events/create">
                                        <button className=" bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-md transition cursor-pointer">
                                            Create New Event
                                        </button>
                                    </Link>
                                </div>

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
                                            {getPaginatedEvents(eventsArray, itemsInTable, currentPage).length > 0
                                            ?
                                            // If the items in the pagniated events are greater than 0, show the full table 	
                                            getPaginatedEvents(eventsArray, itemsInTable, currentPage).map((event) => 
                                                <tr
                                                    key={event.id}
                                                    className="w-20 border-gray-100 transition-colors"
                                                >
                                                    <td className="p-4">{event.name}</td>
                                                    <td className="p-4 flex flex-col gap-1">{event.date.format('dddd, MMMM D, YYYY')}
                                                        <span
                                                        className={`inline-block px-1 py-1 rounded text-white text-sm text-center w-[80px] ${
                                                            event.date.isAfter(dayjs(), 'day') ? 'bg-green-600' : 'bg-red-600'
                                                        }`}
                                                        
                                                        >
                                                        {event.date.isAfter(dayjs(), 'day') ? 'Upcoming' : 'Previous'}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">{event.date.format('h:mmA')}</td>
                                                    <td className="p-4">
                                                        <button
                                                            onClick={() => redirect(`${pageLink}${event.id}`, RedirectType.push)}
                                                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded cursor-pointer"
                                                        >
                                                            Edit
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                            :
                                            // If the items are less than 0, show an indicator of an empty table. 
                                            <tr>
                                                <td colSpan={4} className="p-4 text-center text-gray-500">
                                                    No announcements to display.
                                                </td>
                                            </tr>

                                            }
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
                                
                                {
                                    // Gets the page amount, and turns it into an array (ie. 4 -> [0, 1, 2, 3, 4])
                                    [...Array(getPageAmount(eventsArray.length, itemsInTable)).keys()].map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                                                currentPage === page
                                                ? 
                                                "bg-emerald-700 text-white hover:bg-green-800"
                                                : 
                                                "text-black border border-gray-300 hover:bg-gray-50"
                                            }`
                                        }>
                                            {page + 1}
                                        </button>
                                    ))
                                }

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage + 1 === getPageAmount(eventsArray.length, itemsInTable) || getPageAmount(eventsArray.length, itemsInTable) === 0}
                                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRightIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
