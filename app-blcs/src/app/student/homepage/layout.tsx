'use client'

import { AcademicCapIcon, InboxIcon, CalendarDaysIcon, MapIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid"
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { useState } from "react";
import { ArrowLeftEndOnRectangleIcon, BellAlertIcon, BuildingLibraryIcon, Cog6ToothIcon, HomeIcon, MicrophoneIcon, PencilIcon, PrinterIcon, UserIcon } from "@heroicons/react/24/outline";

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

const links = [
	{ name: "Home", href: "/", icon: <HomeIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Classes", href: "/", icon: <AcademicCapIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Timetable", href: "/", icon: <CalendarDaysIcon className="size-8 sm:size-9 lg:size-10"/>},

	{ name: "School Home Page", href: "/", icon: <HomeIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Events", href: "/", icon: <MicrophoneIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Messages", href: "/", icon: <MapIcon className="size-8 sm:size-9 lg:size-10"/>},

	{ name: "My Profile", href: "/", icon: <UserIcon className="size-8 sm:size-9 lg:size-10"/>},
	{ name: "Settings", href: "/", icon: <Cog6ToothIcon className="size-8 sm:size-9 lg:size-10"/>},	

	{ name: "Log Out", href: "/", icon: <ArrowLeftEndOnRectangleIcon className="size-8 sm:size-9 lg:size-10"/>},	

]

// This is the basic layout for the homepage section. A child component is given and is placed on the sidebar of the page.
export default function HomepageLayout({ children, }: { children: React.ReactNode }) {
	const [isNavOpen, setIsNavOpen] = useState(false);

	const toggleNav = () => {
		setIsNavOpen(!isNavOpen);
	};

	return (
		<div className="flex flex-col h-screen">
			{/* Header with Logo and Hamburger Menu */}
			<header className="w-full flex-1 content-center text-center bg-emerald-800 pt-2 relative flex items-center justify-between px-4"> 
				<Image
					priority
					src={BLCSLogo}
					alt="BLCS logo"
					className=""
				/>
				
				{/* Centered content area */}
				<div className="flex-1"></div>
				
				{/* Navbar Icons and Hamburger Menu */}
				<div className="flex items-center space-x-2">
					{/* Home Icon */}
					<button 
						className="text-white hover:text-emerald-200 transition-colors p-2"
						aria-label="Home"
					>
						<HomeIcon className="h-6 w-6" />
					</button>
					
					{/* Message Icon */}
					<button 
						className="text-white hover:text-emerald-200 transition-colors p-2"
						aria-label="Messages"
					>
						<MapIcon className="h-6 w-6" />
					</button>
					
					{/* Notification Icon */}
					<button 
						className="text-white hover:text-emerald-200 transition-colors p-2"
						aria-label="Notifications"
					>
						<BellAlertIcon className="h-6 w-6" />
					</button>
					
					{/* Hamburger Menu Button - Always present but hidden when menu is open */}
					<button 
						onClick={toggleNav}
						className={`text-white hover:text-emerald-200 transition-colors p-2 z-50 ${
							isNavOpen ? 'invisible' : 'visible'
						}`}
						aria-label="Toggle navigation menu"
					>
						<Bars3Icon className="h-6 w-6" />
					</button>
				</div>
			</header>

			{/* Side Navigation Menu */}
			<nav className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl transform transition-transform duration-300 ease-in-out z-40 ${
				isNavOpen ? 'translate-x-0' : 'translate-x-full'
			}`}>
				<div className="p-6">
					{/* Close button */}
					<div className="flex justify-end mb-6">
						<button 
							onClick={toggleNav}
							className="text-white hover:text-emerald-200 transition-colors p-2"
							aria-label="Close navigation menu"
						>
							<XMarkIcon className="h-8 w-8" />
						</button>
					</div>
					
					{/* Navigation Links */}
					<div className="space-y-4">
						{links.map((item) => (
							<a
								key={item.name}
								href={item.href}
								className="flex items-center px-4 py-4 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
								onClick={() => setIsNavOpen(false)}
							>
								<div className="mr-4">
									<div className="w-6 h-6">
										{item.icon}
									</div>
								</div>
								<span className="font-medium text-lg">{item.name}</span>
							</a>
						))}
					</div>
				</div>
			</nav>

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

			<div className="flex flex-col sm:flex-row lg:flex-row h-auto m-3 sm:m-4 lg:m-5 md:overflow-hidden lg:overflow-hidden">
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
				<section className="flex-1 border border-gray-400 p-4 rounded-lg">
					{children}
				</section>
			</div>
		</div>
	)
}