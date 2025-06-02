'use client'

import NavHeader from "@/components/student/navigation/header";
import NavSidebar from "@/components/student/navigation/sidebar";
import { useState } from "react";

// This is the basic layout for the homepage section. 
// A child component is given and is placed on the sidebar of the page.
export default function StudentLayout({ children, }: { children: React.ReactNode }) {
	// This allows the header to open the sidebar.   
	const [isNavOpen, setIsNavOpen] = useState(false)

	return (
		<main className="flex flex-col h-auto md:h-screen lg:h-screen">
			<NavHeader isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>
			<NavSidebar isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>

			{/* The content of the pages is filled in */}
			<div className="flex-grow m-3 sm:m-4 lg:m-5 ">
				{children}
			</div>
		</main>
	)
}