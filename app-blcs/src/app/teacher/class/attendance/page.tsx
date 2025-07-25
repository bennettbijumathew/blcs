'use client'

import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType } from 'next/navigation'
import dayjs, { Dayjs } from "dayjs"
import { useState } from "react";

interface Lesson {
	id: string
	date: Dayjs
	type: string
	location: string
}

interface LessonDialogProps {
    isDialogOpen: boolean
    toggleDialog: () => void
}

const roomTypes = ['Workshop', 'Lesson'];

const lessons: Lesson[] = [
	{
		id: "LSN1",
		date: dayjs().subtract(10, 'days').hour(7).minute(0),
		type: 'Lecture',
		location: "Room 101"
	},
	{
		id: "LSN2",
		date: dayjs().subtract(9, 'days').hour(8).minute(30),
		type: 'Workshop',
		location: "Lab A"
	},
	{
		id: "LSN3",
		date: dayjs().subtract(8, 'days').hour(9).minute(10),
		type: 'Lecture',
		location: "Room 202"
	},
	{
		id: "LSN4",
		date: dayjs().subtract(7, 'days').hour(10).minute(30),
		type: 'Lecture',
		location: "Room 105"
	},
	{
		id: "LSN5",
		date: dayjs().subtract(6, 'days').hour(11).minute(45),
		type: 'Workshop',
		location: "Workshop Hall"
	},
	{
		id: "LSN6",
		date: dayjs().subtract(5, 'days').hour(12).minute(0),
		type: 'Workshop',
		location: "Tech Lab"
	},
	{
		id: "LSN7",
		date: dayjs().subtract(4, 'days').hour(13).minute(50),
		type: 'Lecture',
		location: "Room 303"
	},
	{
		id: "LSN8",
		date: dayjs().subtract(3, 'days').hour(14).minute(50),
		type: 'Workshop',
		location: "Engineering Lab"
	},
	{
		id: "LSN9",
		date: dayjs().subtract(2, 'days').hour(8).minute(30),
		type: 'Lecture',
		location: "Auditorium"
	},
	{
		id: "LSN10",
		date: dayjs().subtract(1, 'day').hour(9).minute(45),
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
		return array;
	}

	// Returns an empty array, if the currentPage is outside the range of the page amount.
	if (currentPage > getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
		return [];
	}  
	
	// Returns a slice of array, that holds the items in the current page 
	return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage);
}

// This function is used to emulate the process of adding a new lesson. 
const addLessons = (timeInput: string, dateInput: string, typeInput: string, room: string): void => {
	const lessonID = `LSN${lessons.length + 1}`;
	const lessonDate = dayjs(dateInput + timeInput).isValid() == true ? dayjs(dateInput + timeInput) : dayjs();

	lessons.push({
		id: lessonID,
		date: lessonDate,
		type: typeInput,
		location: room
	});
}

function AddLessonDialog({isDialogOpen, toggleDialog}: LessonDialogProps) {
	const [timeInput, setTimeInput] = useState<string>('');
	const [dateInput, setDateInput] = useState<string>('');
	const [typeInput, setTypeInput] = useState<string>(roomTypes[0]);
	const [roomInput, setRoomInput] = useState<string>('');

	const handleSubmit = (e: React.FormEvent) => {
		// Prevent default form submission.
		e.preventDefault(); 
		
		// Adds the lesson into the lessons list.
		addLessons(timeInput, dateInput, typeInput, roomInput);

		// Hides the dialog from the screen.
		toggleDialog();
	}

	return (
		<div 
			// Hides the dialog from the screen, when user presses outside the dialog.
			onClick={toggleDialog}
			className={`${isDialogOpen == true ? 'flex' : 'hidden'} flex-col justify-center items-center fixed inset-0 bg-gray-900/5 z-50`}			
		>
			<form 
				// Prevents the user from leaving the dialog. 
				onClick={(e) => e.stopPropagation()}
				onSubmit={handleSubmit}
				className="flex flex-col w-80 bg-white border border-gray-400 rounded-lg p-4 gap-3 sm:gap-4 lg:gap-5"
			>	
				<div className="flex justify-between items-center h-fit border-b-2 pb-3 border-gray-500">
					<h1 className="font-bold text-lg"> 
						Add Lesson
					</h1>

					<a
						onClick={toggleDialog}
						className="flex border border-gray-300 px-1 rounded-sm hover:bg-gray-100 transition-colors cursor-pointer"
					>
						<XMarkIcon className="size-5"/>
					</a>
				</div>

				<div>
					<p> Set a time for the lesson </p>

					<input 
						required
						aria-required
						type="time"
						value={timeInput}
						onChange={(e) => setTimeInput(e.target.value)}
						className="w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div>
					<p> Set a day for the lesson </p>

					<input 
						required
						aria-required
						type="date"
						value={dateInput}
						onChange={(e) => setDateInput(e.target.value)}
						className="w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div>
					<p> Choose a lesson type </p>

					<select 
						required
						aria-required
						className="w-full px-0.5 p-1.5 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
						value={typeInput}
						onChange={(e) => setTypeInput(e.target.value)}
					>
						{roomTypes.map((type) => (
							<option key={type}>{type}</option>
						))}
					</select>
				</div>

				<div>
					<p> Set a room for the lesson </p>

					<input 
						required
						aria-required
						type="text"
						placeholder="Enter Room Number"
						value={roomInput}
						onChange={(e) => setRoomInput(e.target.value)}
						className="w-full px-1.5 p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div className="text-center mb-1">
					<button 
						type="submit"
						className="text-center w-30 border border-gray-300 p-1 rounded-sm hover:bg-gray-100 transition-colors cursor-pointer"
					>
						Add Lesson
					</button>
				</div>
			</form>  
		</div>
	)
}

export default function TeacherClassAttendancePage() {
	const [lessonsArray, setLessonsArray] = useState<Lesson[]>(lessons);

	// Variables for the search input. 
	const [searchInput, setSearchInput] = useState<string>('');
	
	// Variables for the pagination of the lessons table.
	const [currentPage, setCurrentPage] = useState<number>(0);
	const itemsInTable: number = 4;
	
	// Variables that handle the add lesson dialog
	const [isAddLessonOpen, setIsAddLessonOpen] = useState<boolean>(false);
	
	return (
		<>
			<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
				<AddLessonDialog isDialogOpen={isAddLessonOpen} toggleDialog={() => setIsAddLessonOpen(!isAddLessonOpen)}/>

				<section className="flex flex-col h-fit sm:h-20 lg:h-24 p-4 justify-center border border-gray-400 rounded-lg">
					<h1 className="text-lg font-bold">Lesson Attendances</h1>
				</section>
			
				<section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
					<main className="mb-3 sm:mb-4 lg:mb-5">
						<div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
							<div className="content-center relative w-full">
								<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
			
								<input
									type="text"
									placeholder="Search for Lessons..."
									className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
									value={searchInput}
									onChange={(e) => {
										// Sets the search input. 
										setSearchInput(e.target.value)

										// Sets the array to items that have words that match items in the lessons array. 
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

							<a 
								className="flex justify-between rounded-md items-center w-50 sm:w-40 lg:w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
								onClick={() => setIsAddLessonOpen(true)}
							>
								<PlusIcon className="size-4"/>

								<p className="text-sm sm:text-base"> Add Lesson </p>
							</a>
						</div>

						<div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
							<table className="w-full">
								<thead className="bg-gray-100 border-b border-gray-300">
									<tr>
										<th className="text-left p-2 px-4 w-80">Lesson Date</th>
										<th className="text-left p-2 px-4 w-60">Lesson Timing</th>
										<th className="text-left p-2 px-4 w-60">Lesson Type</th>
										<th className="text-left p-2 px-4 w-60">Location</th>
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

						<button
							onClick={() => setCurrentPage(currentPage + 1)}
							disabled={currentPage + 1 === getPageAmount(lessonsArray.length, itemsInTable) || getPageAmount(lessonsArray.length, itemsInTable) === 0}
							className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						>
							<ChevronRightIcon className="w-4 h-4" />
						</button>
					</div>
				</section>
			</div>
		</>
	)
}