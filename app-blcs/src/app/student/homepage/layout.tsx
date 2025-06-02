'use client'

import { AcademicCapIcon, CalendarDaysIcon } from "@heroicons/react/24/solid"
import { useState } from "react";
import { ArrowLeftEndOnRectangleIcon, MicrophoneIcon, UserIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import NavHeader from "@/components/student/navigation/header";
import NavSidebar from "@/components/student/navigation/sidebar";
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley'
}

const currentDate = 'Wednesday, 20 May 2025'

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
	// Variables that are used for the Navigation Components
	const [isNavOpen, setIsNavOpen] = useState(false);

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
				{/* Collapsible Left Sidebar */}
				<QuickAccessSidebar/>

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