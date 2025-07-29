'use client'

import NavHeader from "@/components/teacher/navigation/header";
import NavSidebar from "@/components/teacher/navigation/sidebar";
import { useState } from "react";

// This is the basic layout for the homepage section, the page's content is placed within children variable. 
export default function TeacherLayout({ children }: { children: React.ReactNode }) {
	// This allows the header to open the sidebar.   
	const [isNavOpen, setIsNavOpen] = useState(false)

	return (
		<main className={`
			flex flex-col min-h-screen
		`}>
		{/* <main className="flex flex-col min-h-screen"> */}
			<NavHeader isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>
			<NavSidebar isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>

			{/* The content of the pages is filled in */}
			{children}
		</main>
	)
}