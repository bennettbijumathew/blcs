'use client'

import NavHeader from "@/components/teacher/navigation/header";

// This is the basic layout for the homepage section, the page's content is placed within children variable. 
export default function TeacherLayout({ children, }: { children: React.ReactNode }) {
	return (
		<main className="flex flex-col min-h-screen">
			<NavHeader/>

			{/* The content of the pages is filled in */}
			{children}
		</main>
	)
}