'use client'

import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid"
import dayjs, { Dayjs } from "dayjs";
import Link from "next/link";
import { useState } from "react";

// Interfaces that are used throughout the code.
interface Event {
	name: string
	start: Dayjs
	color: string
}

// Temporary variables that are used throughout the code.
const currentDate: Dayjs = dayjs().startOf('day')

const events: Event[] = [
	{ name: 'Morning Workout', start: dayjs('12/30/2025').hour(8), color: 'bg-blue-300' }, 
	{ name: 'Morning Breakfast', start: dayjs('07/21/2025').hour(8), color: 'bg-pink-300' },
	{ name: 'Team Standup', start: dayjs('07/21/2025').hour(10), color: 'bg-green-300' },
	{ name: 'Lunch Break', start: currentDate.hour(12), color: 'bg-yellow-300' },
	{ name: 'Project Meeting', start: currentDate.hour(14), color: 'bg-red-300' },
	{ name: 'Code Review', start: currentDate.hour(14), color: 'bg-purple-300' },
	{ name: 'Wrap-up & Notes', start: dayjs('07/21/2025').hour(18), color: 'bg-gray-300' },
]

// This is the timetable component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeTimetableView() {
	const displayedTimes = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
	const [viewDate, setViewDate] = useState<Dayjs>(currentDate)

	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Timetable
				</h1>

				<Link 
					href="/teacher/timetable" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			<div className="flex flex-row w-full mb-4">
				{/* This button pushes the view date of timetable back a day. */}
				<a onClick={() => (setViewDate(viewDate.subtract(1, 'day')))}>
					<div className="h-full p-2 text-center border border-gray-400 rounded-l-md hover:bg-gray-100 transition-colors cursor-pointer">
						<ArrowLeftIcon className="size-6"/>
					</div>
				</a>

				<div className="w-full p-2 border-t border-b border-gray-400"> 
					<p className="font-bold text-center"> {viewDate.format('dddd, MMMM D, YYYY')} </p>
				</div>

				{/* This button pushes the view date of the timetable a day ahead. */}
				<a onClick={() => (setViewDate(viewDate.add(1, 'day')))}>
					<div className="h-full p-2 border border-gray-400 rounded-r-md hover:bg-gray-100 transition-colors cursor-pointer">
						<ArrowRightIcon className="size-6"/>
					</div>
				</a>
			</div>

			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow border border-gray-400 rounded-md">
				{displayedTimes.map((time) => (
						<div 
							key={viewDate.hour(time).format('hA')}
							className="flex h-28 border-b last:border-b-0 border-gray-400"
						>
							<div className="w-30 p-2 border-r border-gray-400 bg-gray-50"> 
								<p className="text-right font-bold"> {viewDate.hour(time).format('hA')} </p>
							</div>

							<div className="w-full p-1"> 
								{events.map((event) => (
									// If the event starting time is the same as the current viewing date, create event on timeline.
									event.start.isSame(viewDate.hour(time))
									?
									<div 
										key={event.name}
										className={`flex justify-between items-center h-10 p-2 m-2 rounded-md ${event.color}`}
									> 
										<h2 className="font-bold"> {event.name} </h2>
										<p> {event.start.format('hA')} </p>
									</div>
									:
									null
								))}
							</div>
						</div>
					))
				}
			</div>
		</>
	)
}