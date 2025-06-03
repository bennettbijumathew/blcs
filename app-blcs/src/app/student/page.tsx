'use client'

import ClassesView from "@/components/student/homepage/classes"
import EventsView from "@/components/student/homepage/events"
import MessagesView from "@/components/student/homepage/messages"
import ProfileView from "@/components/student/homepage/profile"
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
	}
]

const classes = [
	{ code: 'COS30017', title: 'Language Basics', color: '#FF88EE' },
	{ code: 'COS10005', title: 'Web Development', color: '#88CCFF' },
	{ code: 'TNE10006', title: 'Computer Networks', color: '#FFCC88' },
	{ code: 'SWE20001', title: 'Agile Development', color: '#AAFF99' },
	{ code: 'COS20007', title: 'Object Oriented Design', color: '#FFD700' },
	{ code: 'COS30043', title: 'Interface Design', color: '#FF9999' },
	{ code: 'COS20019', title: 'Data Structures & Patterns', color: '#66FFCC' },
	{ code: 'INF30029', title: 'Information Security', color: '#CC88FF' },
	{ code: 'COS10009', title: 'Intro to Programming', color: '#FF9966' },
	{ code: 'COS40007', title: 'AI & Machine Learning', color: '#66CCFF' }
];


export default function StudentHomePage() {
	const [selectedView, setSelectedView] = useState(views[0])

  	return (
    	<div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
			<section className="flex items-center min-h-fit sm:min-h-20 lg:min-h-22 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
				<h1 className="flex-1 text-left font-bold">
					Welcome, {student.name}
				</h1>
				<p className="flex-1 text-right">
					{currentDate}
				</p>
			</section>

			{/* This section shows the buttons to see each view */}
			<section className="flex flex-1 gap-x-3 md:gap-x-4 lg:gap-x-5">
				<main className=" flex-1 p-4 border border-gray-400 rounded-lg">
					<div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg"> 
							Links 
						</h1>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 	 lg:grid-rows-3 mt-4 gap-5">
						{/* Link Buttons - For each link of the website, a button is shown on the page. */}
						{views.map((view) => (
							<a
								key={view.name}
								onClick={() => setSelectedView(view)}
								className="h-full font-semibold"
							>
								<div className="flex items-center h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100">
									<div className="flex-1"> 
										{view.icon} 			
									</div>

									<div className="flex-1 text-right"> 
										<p>
											{view.name} 
										</p>
									</div>
								</div>
							</a>
						))}

						<a
							href="https://blcsmelb.org/"
							className="h-full font-semibold"
						>
							<div className="flex items-center h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100">
								<div className="flex-1"> 
									<MapIcon className="size-8 sm:size-9 lg:size-10"/>			
								</div>

								<div className="flex-1 text-right"> 
									<p>
										BLCS Website
									</p>
								</div>
							</div>
						</a>
					</div>
				</main>

				{/* This section shows the view for the user */}
				<article className="flex-1 p-4 border border-gray-400 rounded-lg">
					{/* {selectedView.view} */}
				</article>
			</section>
   		</div>
 	);
}
