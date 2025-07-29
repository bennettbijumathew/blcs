'use client'

import { useState } from "react"
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import PageHeader from "@/components/teacher/page/page-header"

interface Assignment {
	id: string 
	title: string
	type: string
	dueDate: string
	closeDate: string
	mark: string
}

type ViewMode = "type" | "date"

export default function AssignmentsDashboard() {
	const [upcomingExpanded, setUpcomingExpanded] = useState<boolean>(true)
	const [previousExpanded, setPreviousExpanded] = useState<boolean>(true)
	const [searchTerm, setSearchTerm] = useState<string>("")
	const [viewMode, setViewMode] = useState<ViewMode>("date")

	const upcomingAssignments: Assignment[] = [
		{
			id: "origins-of-language-1",
			title: "Origins of Language",
			type: "Discussion",
			dueDate: "Monday, 7 April 2025",
			closeDate: "Monday, 14 April 2025",
			mark: "-/2"
		},
		{
			id: "language-quiz-1",
			title: "Language Quiz",
			type: "Quiz",
			dueDate: "Monday, 7 April 2025",
			closeDate: "Monday, 14 April 2025",
			mark: "-/2"
		},
		{
			id: "effects-of-history-1",
			title: "Effects of History",
			type: "Assignment",
			dueDate: "Tuesday, 8 April 2025",
			closeDate: "Tuesday, 15 April 2025",
			mark: "-/34"
		},
		{
			id: "history-quiz-1",
			title: "History Quiz",
			type: "Quiz",
			dueDate: "Thursday, 10 April 2025",
			closeDate: "Thursday, 17 April 2025",
			mark: "-/2"
		},
		{
			id: "effects-of-history-resit-1",
			title: "Effects of History - Resit",
			type: "Assignment",
			dueDate: "Thursday, 10 April 2025",
			closeDate: "Thursday, 17 April 2025",
			mark: "-/40"
		}
	]

	const previousAssignments: Assignment[] = [
		{
			id: "guide-to-prayer-1",
			title: "Guide to Prayer",
			type: "Discussion",
			dueDate: "Monday, 7 April 2025",
			closeDate: "Monday, 14 April 2025",
			mark: "2/2"
		},
		{
			id: "language-quiz-2",
			title: "Language Quiz",
			type: "Quiz",
			dueDate: "Monday, 7 April 2025",
			closeDate: "Monday, 14 April 2025",
			mark: "1/2"
		},
		{
			id: "20th-century-history-1",
			title: "20th Century History",
			type: "Assignment",
			dueDate: "Tuesday, 8 April 2025",
			closeDate: "Tuesday, 15 April 2025",
			mark: "27/34"
		},
		{
			id: "event-analysis-1",
			title: "Event Analysis",
			type: "Assignment",
			dueDate: "Thursday, 10 April 2025",
			closeDate: "Thursday, 17 April 2025",
			mark: "-/2"
		},
		{
			id: "brief-history-1",
			title: "Brief History",
			type: "Quiz",
			dueDate: "Thursday, 10 April 2025",
			closeDate: "Thursday, 17 April 2025",
			mark: "-/40"
		}
	]

	const filteredUpcoming: Assignment[] = upcomingAssignments.filter((assignment: Assignment) =>
		assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
		assignment.type.toLowerCase().includes(searchTerm.toLowerCase())
	)

	const filteredPrevious: Assignment[] = previousAssignments.filter((assignment: Assignment) =>
		assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
		assignment.type.toLowerCase().includes(searchTerm.toLowerCase())
	)

	// Function to group assignments by type
	const groupByType = (assignments: Assignment[]): Record<string, Assignment[]> => {
		const grouped = assignments.reduce((acc: Record<string, Assignment[]>, assignment: Assignment) => {
			if (!acc[assignment.type]) {
				acc[assignment.type] = []
			}

			acc[assignment.type].push(assignment)
			
			return acc
		}, {})
		
		// Sort types in preferred order
		const typeOrder: string[] = ['Assignment', 'Quiz', 'Discussion']
		const sortedGrouped: Record<string, Assignment[]> = {}
		
		typeOrder.forEach((type: string) => {
			if (grouped[type]) {
				sortedGrouped[type] = grouped[type]
			}
		})
		
		return sortedGrouped
	}

	interface AssignmentTableProps {
		assignments: Assignment[]
		title: string
		expanded: boolean
		setExpanded: (expanded: boolean) => void
	}

	const AssignmentTable = ({ assignments, title, expanded, setExpanded }: AssignmentTableProps) => {
		if (viewMode === "type") {
			const groupedAssignments: Record<string, Assignment[]> = groupByType(assignments)
			
			return (
				<div className="mb-6">
					<button
						onClick={() => setExpanded(!expanded)}
						className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
					>
						<span className={`inline-block transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
						<span className="font-medium text-sm">{title}</span>
					</button>

					{expanded && (
						<div className="space-y-4">
							{Object.entries(groupedAssignments).map(([type, typeAssignments]) => (
								<div key={type} className="border border-gray-300 rounded overflow-hidden">
									<div className="bg-blue-50 border-b border-gray-300 px-4 py-2">
										<h3 className="font-semibold text-sm text-gray-800 text-center">{type} ({typeAssignments.length})</h3>
									</div>

									<table className="w-full">
										<thead>
											<tr className="bg-gray-100 border-b border-gray-300">
												<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
												<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
												<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Close Date</th>
												<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
											</tr>
										</thead>

										<tbody>
											{typeAssignments.map((assignment: Assignment, index: number) => (
												<tr key={assignment.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
													<td className="px-4 py-3 text-sm">
														<Link 
														href={`/student/classes/assignment/${assignment.id}`}
														className="text-blue-600 hover:underline cursor-pointer"
														>
														{assignment.title}
														</Link>
													</td>
													<td className="px-4 py-3 text-sm text-gray-700">{assignment.dueDate}</td>
													<td className="px-4 py-3 text-sm text-gray-700">{assignment.closeDate}</td>
													<td className="px-4 py-3 text-sm text-gray-700 font-medium">{assignment.mark}</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							))}
						</div>
					)}
				</div>
			)
		}

		// Default date view (original table)
		return (
			<div className="mb-6">
				<button
					onClick={() => setExpanded(!expanded)}
					className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
				>
					<span className={`inline-block transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
					<span className="font-medium text-sm">{title}</span>
				</button>

				{expanded && (
					<div className="border border-gray-300 rounded overflow-hidden">
						<table className="w-full">
							<thead>
								<tr className="bg-gray-100 border-b border-gray-300">
									<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
									<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Type</th>
									<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
									<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Close Date</th>
									<th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
								</tr>
							</thead>

							<tbody>
								{assignments.map((assignment: Assignment, index: number) => (
									<tr key={assignment.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
										<td className="px-4 py-3 text-sm">
											<Link 
												href={`/student/classes/assignment/${assignment.id}`}
												className="text-blue-600 hover:underline cursor-pointer"
											>
												{assignment.title}
											</Link>
										</td>
										<td className="px-4 py-3 text-sm text-gray-700">{assignment.type}</td>
										<td className="px-4 py-3 text-sm text-gray-700">{assignment.dueDate}</td>
										<td className="px-4 py-3 text-sm text-gray-700">{assignment.closeDate}</td>
										<td className="px-4 py-3 text-sm text-gray-700 fonmt-edium">{assignment.mark}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		)
	}

    return (
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <PageHeader title="Assignments"/>
            
            <div className="border border-gray-400 p-4 rounded-lg">
                {/* Inputs */}
                <div className="">
                    <div className="flex flex-col sm:flex-col lg:flex-row items-center gap-4 w-full sm:w-auto lg:w-auto justify-between mb-3 sm:mb-4 lg:mb-5">
                        <div className="flex flex-col sm:flex-row lg:flex-row gap-3 sm:gap-4 lg:gap-5">
                            {/* Search Inputs */}
                            <div className="content-center relative">
                                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
            
                                <input
                                    type="text"
                                    placeholder="Search for Assignments..."
                                    className="w-80 pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            
                            {/* View Toggle Buttons */}
                            <div className="flex flex-row w-80 items-center cursor-pointer select-none">
                                <a
                                    onClick={() => setViewMode("type")}
                                    className={`
                                        h-full flex items-center justify-center flex-1 py-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors
                                        ${viewMode === "type" ? 'bg-emerald-700 text-white' : 'hover:bg-gray-100 text-black'}
                                    `}
                                >
                                    Show by Type
                                </a>

                                <a
                                    onClick={() => setViewMode("date")}
                                    className={`
                                        h-full flex items-center justify-center flex-1 py-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors
                                        ${viewMode === "date" ? 'bg-emerald-700 text-white' : 'hover:bg-gray-100 text-black'}
                                    `}
                                >
                                    Show by Date
                                </a>
                            </div>
                        </div>

                        {/* TODO: Add a modal for new lesson */}
                        <a 
                            className="flex justify-between rounded-md items-center w-50 sm:w-40 lg:w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            <PlusIcon className="size-4"/>

                            <p className="text-sm sm:text-base"> Add Assignment </p>
                        </a>
                    </div>
                </div>

                {/* Assignment Tables */}
                <AssignmentTable
                    assignments={filteredUpcoming}
                    title="Upcoming Assignments"
                    expanded={upcomingExpanded}
                    setExpanded={setUpcomingExpanded}
                />
                
                <AssignmentTable
                    assignments={filteredPrevious}
                    title="Previous Assignments"
                    expanded={previousExpanded}
                    setExpanded={setPreviousExpanded}
                />
            </div>
        </div>
    )
}