import SchoolActions from "@/components/teacher/home/school-actions"
import PageHeader from "@/components/teacher/page/header"
import { AcademicCapIcon, ArchiveBoxIcon, BookOpenIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import dayjs, { Dayjs } from "dayjs"
import { cookies } from "next/headers"
import Link from "next/link"

// Interfaces that are used throughout the code.
interface HomeView {
	name: string
	link: string
	icon: React.ReactNode
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";
const currentDate: Dayjs = dayjs()

async function getUser() {
	try {
		const cookieStore = await cookies();

		// Gets the user details from the Cognito Token stored in the cookies
		const response = await fetch(`${apiLink}/session/getUserDetails`, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
				ContentType: "application/json"
			},
			credentials: "include"
		})

		const data = await response.json()

		return {
			username: `Teacher::${data.username}`,
			firstName: data.firstName,
			lastName: data.lastName
		}
	} 
	catch (error) {
		return null
	}
}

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
export default async function TeacherHomeLayout({children}: {children: React.ReactNode}) {
	const user = await getUser()
	
	return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<PageHeader title={					
				user != null
				?
				`Welcome, ${user.firstName} ${user.lastName}`
				:
				`Welcome`
			}>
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
									`}>
									{item.icon}

									<p className="text-right select-none">{item.name}</p>
								</div>
							</Link>
						))}
					</div>

					<div className="h-fit flex justify-between p-4 border border-gray-400 rounded-lg">
						<SchoolActions/>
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
 