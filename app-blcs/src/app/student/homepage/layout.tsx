import { AcademicCapIcon, InboxIcon, UserCircleIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";

const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

const links = [
	{ name: "Classes", href: "/student/homepage/classes", icon: <AcademicCapIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Messages", href: "/", icon: <InboxIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Timetable", href: "/", icon: <CalendarDaysIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "My Profile", href: "/", icon: <UserCircleIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Events", href: "/", icon: <FilmIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "BLCS Website", href: "/", icon: <MapIcon className="size-8 sm:size-9 lg:size-10"/>},
]

export default function HomepageLayout({ children, }: { children: React.ReactNode }) {
	return (
		<div className="h-full md:h-screen lg:h-screen flex flex-col">
			<header className="bg-emerald-800 pt-2">
				<Image
					priority
					src={BLCSLogo}
					alt="BLCS logo"
					className="float-left"
				/>
			</header>

			<section className="flex border border-gray-400 p-4 rounded-lg h-fit mb-0 m-3 sm:h-20 sm:mb-0 sm:m-4 lg:h-24 lg:mb-0 lg:m-6">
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

			<div className="flex h-full m-3 flex-col sm:flex-row sm:m-4 lg:flex-row lg:m-6">
				<section className="flex-1 border border-gray-400 p-4 rounded-lg h-auto mb-3 mr-0 sm:mb-0 sm:mr-4 lg:mb-0 lg:mr-6">
					<div className="h-fit border-b-2 border-gray-500 pb-2">
						<h1 className="font-bold tessxt-lg"> 
							Links 
						</h1>
					</div>

					<div className="grid h-9/10 mt-4 m-auto place-content-center gap-5 grid-cols-1 grid-rows-1 sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-2 lg:grid-rows-3">
						{links.map((item) => (
							<a
								key={item.name}
								href={item.href}
								className="h-full sm:h-full lg:h-9/10 font-semibold"
							>
								<div className="flex items-center h-full hover:bg-gray-100 border border-gray-400 p-4 rounded-md">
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

				<section className="flex-1 border border-gray-400 p-4 rounded-lg h-auto">
					{children}
				</section>
			</div>
		</div>
	)
}