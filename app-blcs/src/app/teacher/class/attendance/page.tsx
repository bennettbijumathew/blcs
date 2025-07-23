'use client'

import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType } from 'next/navigation'
import dayjs, { Dayjs } from "dayjs"
import { useState } from "react"

interface Class {
    id: string
    shortname: string
    name: string 
}

interface Lesson {
	id: string
	date: Dayjs
	type: 'Lecture' | 'Workshop'
	location: string
}

const currentClass: Class = {
	id: 'c1',
	shortname: 'COS30017',
	name: 'Language Basics'
}

const lessons: Lesson[] = [
	{
		id: "LSN001",
		date: dayjs().subtract(10, 'days'),
		type: 'Lecture',
		location: "Room 101"
	},
	{
		id: "LSN002",
		date: dayjs().subtract(9, 'days'),
		type: 'Workshop',
		location: "Lab A"
	},
	{
		id: "LSN003",
		date: dayjs().subtract(8, 'days'),
		type: 'Lecture',
		location: "Room 202"
	},
	{
		id: "LSN004",
		date: dayjs().subtract(7, 'days'),
		type: 'Lecture',
		location: "Room 105"
	},
	{
		id: "LSN005",
		date: dayjs().subtract(6, 'days'),
		type: 'Workshop',
		location: "Workshop Hall"
	},
	{
		id: "LSN006",
		date: dayjs().subtract(5, 'days'),
		type: 'Workshop',
		location: "Tech Lab"
	},
	{
		id: "LSN007",
		date: dayjs().subtract(4, 'days'),
		type: 'Lecture',
		location: "Room 303"
	},
	{
		id: "LSN008",
		date: dayjs().subtract(3, 'days'),
		type: 'Workshop',
		location: "Engineering Lab"
	},
	{
		id: "LSN009",
		date: dayjs().subtract(2, 'days'),
		type: 'Lecture',
		location: "Auditorium"
	},
	{
		id: "LSN010",
		date: dayjs().subtract(1, 'day'),
		type: 'Workshop',
		location: "Room 210"
	}
];

// This function is used to get the page amount for the pagination table. 
const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage); 
}

// This function is used to get pagniated verison of the lessons array.
const getPaginatedLessons = (array: Lesson[], itemsPerPage: number, currentPage: number) => {
    // Returns the array in its current form if there are more item slots than items of lessons.
    if (itemsPerPage >= array.length) {
        return array
    }

    // Returns an empty array, if the currentPage is outside the range of the page amount.
    if (currentPage > getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
        return []
    }  
    
    // Returns a slice of array, that holds the items in the current page 
    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage)
}

export default function TeacherClassAttendancePage() {
	const [lessonsArray, setLessonsArray] = useState<Lesson[]>(lessons)

	// Variables for the search input. 
	const [searchInput, setSearchInput] = useState<string>('')
	
	// Variables for the pagination of the lessons table.
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 5;
	
	return (
		<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
			<section className="flex flex-col h-fit sm:h-20 lg:h-24 p-4 justify-center border border-gray-400 rounded-lg">
				<h1 className="text-lg font-bold">Lesson Attendances</h1>
				<p className="text-sm">{currentClass.shortname} - {currentClass.name} </p>
			</section>
    
			<section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
                <main className="mb-3 sm:mb-4 lg:mb-5">

					<div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
						<div className="content-center relative w-full sm:w-80">
							<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
		
							<input
								type="text"
								placeholder="Search for Lessons..."
								className="w-full mt-2 sm:mt-0 pl-10 pr-4 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
								value={searchInput}
								onChange={(e) => {
									// Sets the search input and changes the resources array to find similar items to the search input. 
									setSearchInput(e.target.value)
									setLessonsArray(lessons.filter((lessons) => (
										lessons.date.format('dddd MMMM D YYYY h:mmA').toLowerCase().includes(e.target.value.toLowerCase()) == true 
										||
										lessons.location.toLowerCase().includes(e.target.value.toLowerCase()) == true
										||
										lessons.type.toLowerCase().includes(e.target.value.toLowerCase()) == true
									)))
								}}
							/>
						</div>

						<a className="flex justify-between rounded-md items-center w-40 p-2 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer">
							<PlusIcon className="size-5"/>

							<p> Add Lesson </p>
						</a>
					</div>

					<div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
						<table className="w-full">
							<thead className="bg-gray-100 border-b border-gray-300">
								<tr>
									<th className="text-left p-2 px-4">Lesson Date</th>
									<th className="text-left p-2 px-4 w-80">Lesson Timing</th>
									<th className="text-left p-2 px-4 w-80">Lesson Type</th>
									<th className="text-left p-2 px-4 w-80">Location</th>
								</tr>
							</thead>
								
							<tbody>  
								{getPaginatedLessons(lessonsArray, itemsInTable, currentPage).length > 0
								?
								// If the items in the pagniated lessons are greater than 0, show the full table 	
								getPaginatedLessons(lessonsArray, itemsInTable, currentPage).map((lesson) => (
									<tr
										key={lesson.id}
										className="w-20 border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
										onClick={() => redirect(`/teacher/class/attendance/${lesson.id}`, RedirectType.push)}
									>
										<td className="p-4">{lesson.date.format('dddd, MMMM D, YYYY')}</td>
										<td className="p-4">{lesson.date.format('h:mmA')}</td>
										<td className="p-4">{lesson.type}</td>
										<td className="p-4">{lesson.location}</td>
									</tr>
								))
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

				<div className="flex gap-x-3 sm:gap-x-4 lg:gap-x-5 justify-center">
                    {
                        // Gets the page amount, and turns it into an array (ie. 4 -> [0, 1, 2, 3, 4])
                        [...Array(getPageAmount(lessonsArray.length, itemsInTable)).keys()].map((page) => (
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
                </div>

			</section>
		</div>
	)
}