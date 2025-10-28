'use client'
 
import { AcademicCapIcon, InboxIcon, UserCircleIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import dayjs, { Dayjs } from "dayjs"
import Link from "next/link"
import { usePathname } from "next/navigation"

// Interfaces that are used throughout the code.
interface HomeView {
	name: string
	link: string
	icon: React.ReactNode
}

interface Student {
	name: string
}

// These variables are temporary data structures that are used throughout the website.
const currentDate: Dayjs = dayjs()

const currentStudent: Student = {
	name: 'Cameron Wolley'
}

const views: HomeView[] = [
	{
		name: "Classes",
		link: "/student/home/classes", 
		icon: <AcademicCapIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Announcements",
		link: "/student/classes/announcements", 
		icon: <InboxIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Timetable",
		link: "/student/home/timetable", 
		icon: <CalendarDaysIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Profile",
		link: "/student/home/profile", 
		icon: <UserCircleIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Events",
		link: "/student/home/events", 
		icon: <FilmIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "BLCS Website",
		link: "/student/home/school", 
		icon: <MapIcon className = "size-8 sm:size-9 lg:size-10"/>
	}
]

// For the student homepage, the layout is created with a place to store the page's current view such as events list. 
export default function StudentHomeLayout({ children, }: { children: React.ReactNode }) {
	const pathname = usePathname()

	return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<section className="flex items-center justify-between min-h-fit sm:min-h-20 lg:min-h-22 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg text-left font-bold">
					Welcome, {currentStudent.name}
				</h1>

				<p className="text-right">
					{currentDate.format('dddd, MMMM D, YYYY')}
				</p>
			</section>

			<main className="flex flex-grow flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5 mb-3 sm:mb-4 lg:mb-5">
				{/* This section shows the buttons to see each view */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg overflow-hidden mb-3 sm:mb-0 lg:mb-0">
					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg">
							School Links
						</h1>
					</div>

					<div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-full gap-4">
						{/* View Buttons - A new view is shown on the layout when the button is pressed */}
						{views.map((item) => (
							<Link
								key={item.name}
								href={item.link}
								className="h-full font-semibold"
							>
								<div className={`
									flex items-center justify-between h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100 transition-colors
									${item.link == pathname ? "bg-gray-100" : null }
								`}>
									{item.icon}

									<p className="text-right select-none">{item.name}</p>
								</div>
							</Link>
						))}
					</div>
				</section>
						
				{/* The selected view is placed here */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg ">
					{children}
				</section>
			</main>
		</div>
	);
}
