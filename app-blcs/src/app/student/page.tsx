'use client'

import ClassesView from "@/components/student/homepage/classes"
import EventsView from "@/components/student/homepage/events"
import MessagesView from "@/components/student/homepage/messages"
import ProfileView from "@/components/student/homepage/profile"
import SchoolView from "@/components/student/homepage/school"
import TimetableView from "@/components/student/homepage/timetable"
import { AcademicCapIcon, InboxIcon, UserCircleIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import { useState } from "react"

// These variables are temporary data structures that are used throughout the website.
const currentDate = 'Wednesday, 20 May 2025'

const student = {
	name: 'Cameron Wolley'
}

const views = [
	{
		name: "Messages",
		view: <MessagesView/>,
		icon: <InboxIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Classes",
		view: <ClassesView/>,
		icon: <AcademicCapIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Timetable",
		view: <TimetableView/>,
		icon: <CalendarDaysIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "My Profile",
		view: <ProfileView/>,
		icon: <UserCircleIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Events",
		view: <EventsView/>,
		icon: <FilmIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "BLCS Website",
		view: <SchoolView/>,
		icon: <MapIcon className = "size-8 sm:size-9 lg:size-10"/>
	}
]

export default function StudentHomePage() {
	const [selectedView, setSelectedView] = useState(views[0])

  	return (
    	<div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
			{/* This section is the welcome header */}
			<section className="flex items-center min-h-fit sm:min-h-20 lg:min-h-22 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg flex-1 text-left font-bold">
					Welcome, {student.name}
				</h1>

				<p className="flex-1 text-right">
					{currentDate}
				</p>
			</section>

			<main className="flex flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
				{/* This section shows the buttons to see each view */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg overflow-hidden mb-3 sm:mb-0 lg:mb-0">
					<div className="h-fit pb-2 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg"> 
							Links 
						</h1>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-9/10 mt-4 gap-5">
						{/* View Buttons - A new view is shown when the button is pressed */}
						{views.map((item) => (
							<a
								key={item.name}
								onClick={() => setSelectedView(item)}
								className="h-full font-semibold"
							>
								<div className="flex items-center h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100">
									<div className="flex-1"> 
										{item.icon} 			
									</div>

									<div className="flex-1 text-right"> 
										<p>
											{item.name} 
										</p>
									</div>
								</div>
							</a>
						))}
					</div>

				</section>

				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg"> 
					{selectedView.view}
				</section>
			</main>

   		</div>
 	);
}
