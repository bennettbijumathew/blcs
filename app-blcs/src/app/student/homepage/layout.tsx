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
		<div className="min-h-screen">
			<header className="flex-1 content-center text-center bg-emerald-800 w-full pt-2">
			{/* <header className="flex-1 content-center text-center bg-rose-400 sm:bg-fuchsia-400 lg:bg-indigo-400 w-full pt-2"> */}
				<Image
					priority
					src={BLCSLogo}
					alt="BLCS logo"
					className="float-left"
				/>
			</header>

			<main className="m-2 sm:m-4 lg:m-6 h-svh">
				<section className="flex justify-between border border-gray-400 p-4 rounded-lg h-fit sm:h-20 lg:h-22 mb-2 sm:mb-4 lg:mb-6">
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

				<div className="flex flex-col sm:flex-row lg:flex-row h-full max-h-auto">
					<section className="flex-1 justify-between border border-gray-400 p-4 rounded-lg h-auto mr-0 sm:mr-2 lg:mr-3 mb-2 sm:mb-0 lg:mb-0">
						<div className="border-b-2 border-gray-500 pb-2 h-fit">
							<h1 className="font-bold text-lg"> 
								Links 
							</h1>
						</div>

						<div className="grid mt-4 mb-4 gap-4 grid-cols-1 grid-rows-1 sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-2 lg:grid-rows-3">
							{links.map((item) => (
								<a
									key={item.name}
									href={item.href}
									className="font-semibold"
								>
									<div className="hover:bg-gray-100 flex items-center border border-gray-400 p-4 p-4 rounded-md h-18 sm:h-20 lg:h-28">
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

					<section className="flex-1 justify-between border border-gray-400 p-4 rounded-lg h-auto ml-0 sm:ml-2 lg:ml-3">
						{children}
					</section>
				</div>
			</main>
		</div>
	)
}