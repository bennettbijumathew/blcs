'use client'

import NavHeader from "@/components/student/navigation/header";
import NavSidebar from "@/components/student/navigation/sidebar";
import { useState } from "react";
import RoleGuard from "@/components/rbac/role-guard";

// This is the basic layout for the homepage section. 
// A child component is given and is placed on the sidebar of the page.
export default function StudentLayout({ children, }: { children: React.ReactNode }) {
	// This allows the header to open the sidebar.   
	const [isNavOpen, setIsNavOpen] = useState(false)

	return (
		<RoleGuard allowedGroups={["student"]}>
			<main className="flex flex-col min-h-screen">
				<NavHeader isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>
				<NavSidebar isNavOpen={isNavOpen} toggleNav={() => setIsNavOpen(!isNavOpen)}/>

				{/* The content of the pages is filled in */}
				{children}
			</main>
		</RoleGuard>
	)
}
