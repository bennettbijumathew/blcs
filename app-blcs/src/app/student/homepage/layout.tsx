'use client'

import { AcademicCapIcon, CalendarDaysIcon } from "@heroicons/react/24/solid"
import { useState } from "react";
import { ArrowLeftEndOnRectangleIcon, BellAlertIcon, Cog6ToothIcon, HomeIcon, MicrophoneIcon, UserIcon, ChevronLeftIcon, ChevronRightIcon, InformationCircleIcon, SpeakerWaveIcon, CameraIcon, ChatBubbleBottomCenterIcon, ChatBubbleLeftEllipsisIcon, BookOpenIcon, TicketIcon, CalendarIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import NavHeader from "@/components/student/navigation/header";
import NavSidebar from "@/components/student/navigation/sidebar";

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

// Separate links for left sidebar (quick access on the left, you'll need this section for class functionality)
const quickAccessLinks = [
	{ name: "About", href: "/", icon: <InformationCircleIcon className="w-5 h-5"/>},
	{ name: "Announcements", href: "/", icon: <SpeakerWaveIcon className="w-5 h-5"/>},
	{ name: "Zoom", href: "/", icon: <CameraIcon className="w-5 h-5"/>},
	{ name: "Moodle", href: "/", icon: <MicrophoneIcon className="w-5 h-5"/>},
	{ name: "Discussion", href: "/", icon: <ChatBubbleBottomCenterIcon className="w-5 h-5"/>},
	{ name: "Assignment", href: "/", icon: <BookOpenIcon className="w-5 h-5"/>},
	{ name: "Results", href: "/", icon: <TicketIcon className="w-5 h-5"/>},
	{ name: "Schedule", href: "/", icon: <CalendarIcon className="w-5 h-5"/>},
]

// Links for the main content area
const contentLinks = [
	{ name: "Classes", href: "/", icon: <AcademicCapIcon className="w-5 h-5"/>},
	{ name: "Messages", href: "/", icon: <ChatBubbleBottomCenterTextIcon className="w-5 h-5"/>},
	{ name: "Timetable", href: "/", icon: <CalendarDaysIcon className="w-5 h-5"/>},
	{ name: "My Profile", href: "/", icon: <UserIcon className="w-5 h-5"/>},
	{ name: "Events", href: "/", icon: <MicrophoneIcon className="w-5 h-5"/>},	
	{ name: "BLCS Website", href: "/", icon: <ArrowLeftEndOnRectangleIcon className="w-5 h-5"/>},	
]

// This is the basic layout for the homepage section. A child component is given and is placed on the sidebar of the page.
export default function HomepageLayout({ children, }: { children: React.ReactNode }) {
	const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(true);
	
	// Variables that are used for the Navigation Components
	const [isNavOpen, setIsNavOpen] = useState(false);

	const toggleLeftMenu = () => {
		setIsLeftMenuOpen(!isLeftMenuOpen);
	};

	return (
		<div className="flex flex-col h-screen">
			{/* Header with Logo */}
			<NavHeader isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>

			{/* Right Side Navigation Menu */}
			<NavSidebar isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>


			{/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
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

			{/* Sidebar functionaltiy for classes, you'll need this part. Please add to classes when needed*/}
			<div className="flex h-auto m-3 sm:m-4 lg:m-5 md:overflow-hidden lg:overflow-hidden relative">
				{/* Collapsible Left Sidebar (Independent Quick Access Menu). Related Array also commented, you'll need this part*/}
				<div className={`${isLeftMenuOpen ? 'w-72' : 'w-14'} transition-all duration-300 ease-in-out border border-gray-400 rounded-lg bg-white relative mr-3 sm:mr-4 lg:mr-5 flex-shrink-0`}>
					{/* Toggle Button */}
					<button
						onClick={toggleLeftMenu}
						className="absolute top-3 right-2 z-10 p-2 rounded-full hover:bg-gray-100 transition-colors"
						aria-label={isLeftMenuOpen ? "Collapse sidebar" : "Expand sidebar"}
					>
						{isLeftMenuOpen ? (
							<ChevronLeftIcon className="h-5 w-5 text-gray-600" />
						) : (
							<ChevronRightIcon className="h-5 w-5 text-gray-600" />
						)}
					</button>

					{/* Left Sidebar Content */}
					<div className="p-4">
						<div className={`h-fit mb-4 pb-2 border-b-2 border-gray-500 ${!isLeftMenuOpen && 'hidden'}`}>
							<h1 className="font-bold text-base"> 
								Quick Access 
							</h1>
						</div>

						<div className={`space-y-3 mt-4 ${!isLeftMenuOpen && 'mt-8'}`}>
							{/* Quick access items - separate from hamburger menu */}
							{quickAccessLinks.map((item) => (
								<a
									key={`sidebar-${item.name}`}
									href={item.href}
									className="block font-semibold group"
									title={!isLeftMenuOpen ? item.name : ''}
								>
									<div className={`flex items-center border border-gray-300 p-3 rounded-md hover:bg-gray-50 transition-colors ${
										!isLeftMenuOpen ? 'justify-center' : ''
									}`}>
										<div className={`${isLeftMenuOpen ? 'mr-3' : ''} flex-shrink-0`}> 
											{item.icon}		
										</div>

										{isLeftMenuOpen && (
											<div className="flex-1 min-w-0"> 
												<p className="text-xs truncate">
													{item.name} 
												</p>
											</div>
										)}
									</div>
								</a>
							))}
						</div>
					</div>
				</div>

				{/* Main Content Area */}
				<div className="flex flex-col sm:flex-row lg:flex-row flex-1">
					{/* Links Section */}
					<section className="flex-1 h-auto mb-3 mr-0 sm:mb-0 sm:mr-4 lg:mb-0 lg:mr-5 p-4 border border-gray-400 rounded-lg">
						<div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
							<h1 className="font-bold text-lg"> 
								Links 
							</h1>
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-9/10 mt-4 gap-5">
							{/* Link Buttons - For each link of the website, a button is shown on the page. */}
							{contentLinks.map((item) => (
								<a
									key={item.name}
									href={item.href}
									className="h-full font-semibold"
								>
									<div className="flex items-center h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100">
										<div className="flex-1 flex justify-center"> 
											<div className="w-8 h-8">
												{item.icon}
											</div>			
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
		</div>
	)
}