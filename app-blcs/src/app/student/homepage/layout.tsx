import { AcademicCapIcon, InboxIcon, UserCircleIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

const links = [
	{ name: "Classes", href: "/student/homepage/classes", icon: <AcademicCapIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Messages", href: "/student/homepage/messages", icon: <InboxIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Timetable", href: "/", icon: <CalendarDaysIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "My Profile", href: "/student/homepage/profile", icon: <UserCircleIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Events", href: "/student/homepage/events", icon: <FilmIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "BLCS Website", href: "https://blcsmelb.org/", icon: <MapIcon className="size-8 sm:size-9 lg:size-10"/>},
]

// This is the basic layout for the homepage section. A child component is given and is placed on the sidebar of the page.
export default function HomepageLayout({ children, }: { children: React.ReactNode }) {
	return (
		<div className="flex flex-col h-screen">
			{/* Temporary Navigation Bar */}
			<header className="w-full flex-1 content-center text-center bg-emerald-800 pt-2"> 
				<Image
					priority
					src={BLCSLogo}
					alt="BLCS logo"
					className="float-left"
				/>
			</header>

			<section className="flex h-fit sm:h-20 lg:h-24 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
				{/* Welcome Bar */}
				<div className="flex-1 content-center text-left">
					<h1 className="font-bold"> 
						Welcome, {student.name} 
					</h1>
				</div>

				<div className="flex-1 content-center text-right">
					<h1> 
						{currentDate} 
					</h1>
				</div>
			</section>

			<div className="flex flex-col sm:flex-row lg:flex-row h-full m-3 sm:m-4 lg:m-5 md:overflow-hidden lg:overflow-hidden">
				{/* Links Section */}
				<section className="flex-1 h-auto mb-3 mr-0 sm:mb-0 sm:mr-4 lg:mb-0 lg:mr-5 p-4 border border-gray-400 rounded-lg">
					<div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg"> 
							Links 
						</h1>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-9/10 mt-4 gap-5">
						{/* Link Buttons - For each link of the website, a button is shown on the page. */}
						{links.map((item) => (
							<a
								key={item.name}
								href={item.href}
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

				{/* Sidebar Space - Using the layout, Next.JS creates a page with a filled in sidebar section based on user's link */}
				<section className="flex flex-col flex-1 border border-gray-400 p-4 rounded-lg">
					{children}
				</section>
			</div>
		</div>
	)
}