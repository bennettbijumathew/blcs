'use client'

import NavHeader from "@/components/teacher/navigation/header";
import NavSidebar from "@/components/teacher/navigation/sidebar";
import { useState } from "react";
import RoleGuard from "@/components/rbac/role-guard";

// This is the basic layout for the homepage section, the page's content is placed within children variable. 
export default function TeacherLayout({ children }: { children: React.ReactNode }) {
	// This allows the header to open the sidebar.   
	const [isNavOpen, setIsNavOpen] = useState(false)

	return (
		<RoleGuard allowedGroups={["teacher"]}>
			<main className="flex flex-col min-h-screen">
				<NavHeader toggleNav={() => setIsNavOpen(!isNavOpen)}/>
				<NavSidebar isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>

				{/* The content of the pages is filled in */}
				{children}
			</main>
		</RoleGuard>
	)
}
