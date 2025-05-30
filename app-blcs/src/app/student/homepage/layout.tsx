'use client'

import { AcademicCapIcon, InboxIcon, CalendarDaysIcon, MapIcon, Bars3Icon, XMarkIcon, HomeModernIcon } from "@heroicons/react/24/solid"
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { useState } from "react";
import { ArrowLeftEndOnRectangleIcon, BellAlertIcon, Cog6ToothIcon, HomeIcon, MicrophoneIcon, UserIcon, ChevronLeftIcon, ChevronRightIcon, InformationCircleIcon, SpeakerWaveIcon, CameraIcon, ChatBubbleBottomCenterIcon, ChatBubbleLeftEllipsisIcon, BookOpenIcon, TicketIcon, CalendarIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

// Separate links for hamburger menu (main navigation)
const mainNavLinks = [
	{ name: "Home", href: "/", icon: <HomeIcon className="w-5 h-5"/>},
	{ name: "Classes", href: "/", icon: <AcademicCapIcon className="w-5 h-5"/>},
	{ name: "Timetable", href: "/", icon: <CalendarDaysIcon className="w-5 h-5"/>},
	{ name: "School Home Page", href: "/", icon: <HomeModernIcon className="w-5 h-5"/>},
	{ name: "Events", href: "/", icon: <MicrophoneIcon className="w-5 h-5"/>},
	{ name: "Messages", href: "/", icon: <ChatBubbleLeftEllipsisIcon className="w-5 h-5"/>},
	{ name: "My Profile", href: "/", icon: <UserIcon className="w-5 h-5"/>},
	{ name: "Settings", href: "/", icon: <Cog6ToothIcon className="w-5 h-5"/>},	
	{ name: "Log Out", href: "/", icon: <ArrowLeftEndOnRectangleIcon className="w-5 h-5"/>},	
]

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
	const [isNavOpen, setIsNavOpen] = useState(false);
	const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(true);

	const toggleNav = () => {
		setIsNavOpen(!isNavOpen);
	};

	const toggleLeftMenu = () => {
		setIsLeftMenuOpen(!isLeftMenuOpen);
	};

	return (
		<div className="flex flex-col h-screen">
			{/* Header with Logo and Hamburger Menu */}
			<header className="w-full flex-1 content-center text-center bg-emerald-800 pt-2 relative flex items-center justify-between"> 
				<Image
					priority
					src={BLCSLogo}
					alt="BLCS logo"
					className=""
				/>
				
				{/* Centered content area */}
				<div className="flex-1"></div>
				
				{/* Navbar Icons and Hamburger Menu */}
				<div className="flex items-center space-x-2 px-4">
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
						<ChatBubbleLeftEllipsisIcon className="h-6 w-6" />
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

			{/* Right Side Navigation Menu (Hamburger Menu) */}
			<nav className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl transform transition-transform duration-300 ease-in-out z-40 ${
				isNavOpen ? 'translate-x-0' : 'translate-x-full'
			}`}>
				<div className="flex flex-col h-full">
					{/* Header with close button */}
					<div className="flex justify-end p-6 pb-0 flex-shrink-0">
						<button 
							onClick={toggleNav}
							className="text-white hover:text-emerald-200 transition-colors p-2"
							aria-label="Close navigation menu"
						>
							<XMarkIcon className="h-8 w-8" />
						</button>
					</div>
					
					{/* Scrollable Navigation Content */}
					<div className="flex-1 overflow-y-auto px-6 pb-6">
						<div className="space-y-4 pt-2">
							{mainNavLinks.map((item) => (
								<a
									key={item.name}
									href={item.href}
									className="flex items-center px-4 py-4 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
									onClick={() => setIsNavOpen(false)}
								>
									<div className="mr-4 flex items-center justify-center flex-shrink-0">
										<div className="w-5 h-5">
											{item.icon}
										</div>
									</div>
									<span className="font-medium text-lg leading-5">{item.name}</span>
								</a>
							))}
						</div>
					</div>
				</div>
			</nav>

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
