'use client'

import PageHeader from "@/components/teacher/page/header"
import { AcademicCapIcon, ArchiveBoxIcon, CalendarDaysIcon, FilmIcon, MapIcon, StarIcon, BookOpenIcon } from "@heroicons/react/24/solid"
import dayjs, { Dayjs } from "dayjs"
import Link from "next/link"
import { usePathname } from "next/navigation"
import useSWR from "swr"

// Interfaces that are used throughout the code.
interface HomeView {
	name: string
	link: string
	icon: React.ReactNode
}

interface Teacher {
	name: string
	pendingAcknowledgement: number
}

// These variables are temporary data structures that are used throughout the website.
const currentDate: Dayjs = dayjs()

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const views: HomeView[] = [
	{
		name: "Classes",
		link: "/teacher/home/classes", 
		icon: <AcademicCapIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Timetable",
		link: "/teacher/home/timetable", 
		icon: <CalendarDaysIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Resources",
		link: "/teacher/home/resources", 
		icon: <ArchiveBoxIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Events",
		link: "/teacher/home/events", 
		icon: <FilmIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "BLCS Website",
		link: "/teacher/home/school", 
		icon: <MapIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
	{
		name: "Moodle",
		link: "/teacher/home/moodle",
		icon: <BookOpenIcon className = "size-8 sm:size-9 lg:size-10"/>
	},
]

// For the teacher homepage, the layout is created with a place to store the page's current view such as events list. 
export default function TeacherHomeLayout({children}: {children: React.ReactNode}) {
	const pathname = usePathname()
	interface Action {
		acknowledgedByCurrentTeacher: boolean;
	}
	
	const { data: actions = [] } = useSWR('/api/schoolactions?teacherId=teacher1', fetcher)
	
	const pendingCount = actions.filter((action: Action) => !action.acknowledgedByCurrentTeacher).length
	
	const currentTeacher: Teacher = {
		name: 'Sarah Jones', 
		pendingAcknowledgement: pendingCount
	}
	
	return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<PageHeader title={`Welcome ${currentTeacher.name}`}>
				<p className="text-right">
					{currentDate.format('dddd, MMMM D, YYYY')}
				</p>
			</PageHeader>

			<main className="flex flex-grow flex-col sm:flex-row lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
				{/* This section shows the buttons to see each view */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg overflow-hidden mb-3 sm:mb-0 lg:mb-0">
					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg">
							School Links
						</h1>
					</div>

					<div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-full gap-4 pb-4">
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

					<div className="h-fit flex justify-between p-4 border border-gray-400 rounded-lg">
						<div className="flex h-fit items-center gap-x-4">
							<div className="bg-gray-950 text-white p-2 rounded-full">
								<StarIcon className="size-5"/>
							</div>

							<div> 
								<h2 className="font-semibold"> School Actions </h2>
								<p> Pending Acknowledgements ({currentTeacher.pendingAcknowledgement}) </p>
							</div>

						</div>

						<Link 
							// TODO: Need to connect this
							href="/teacher/schoolactions" 
							className="flex border border-gray-300 pl-4 pr-4 rounded-sm hover:bg-gray-100 transition-colors"
						>
							<p className="text-sm text-center self-center select-none"> View More </p>
						</Link>
					</div>
				</section>
						
				{/* The selected view is placed here */}
				<section className="flex flex-1 flex-col p-4 border border-gray-400 rounded-lg">
					{children}
				</section>
			</main>
		</div>
	);
}
 