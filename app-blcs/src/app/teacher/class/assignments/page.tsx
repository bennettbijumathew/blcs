'use client'

import { PlusIcon } from "@heroicons/react/24/outline"
import PageHeader from "@/components/teacher/page/header"
import AssignmentTable from "@/components/teacher/assignments/assignment-table"
import SearchBar from "@/components/teacher/page/search-bar"
import ViewToggle from "@/components/teacher/assignments/view-toggle"
import dayjs from "dayjs"

// Interfaces that are used throughout the code.
interface AssignmentsProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
};

interface Assignment {
	id: string 
	title: string
	type: string
	submitDate: number | null
	dueDate: number
	closeDate: number
	mark: string | null
}

type ViewMode = "type" | "date"

const assignments: Assignment[] = [
  {
		id: "origins-of-language-1",
		title: "Origins of Language",
		type: "Discussion",
		submitDate: dayjs("Monday, 7 April 2025").valueOf(),
		dueDate: dayjs("Monday, 7 April 2025").valueOf(),
		closeDate: dayjs("Monday, 14 April 2025").valueOf(),
		mark: null
	},
	{
		id: "language-quiz-1",
		title: "Language Quiz",
		type: "Quiz",
		submitDate: dayjs().valueOf(),
		dueDate: dayjs().add(5, 'day').valueOf(),
		closeDate: dayjs().add(10, 'day').valueOf(),
		mark: null
	},
	{
		id: "effects-of-history-1",
		title: "Effects of History",
		type: "Assignment",
		submitDate: dayjs("Tuesday, 8 April 2025").valueOf(),
		dueDate: dayjs("Tuesday, 8 April 2025").valueOf(),
		closeDate: dayjs("Tuesday, 15 April 2025").valueOf(),
		mark: null
	},
	{
		id: "history-quiz-1",
		title: "History Quiz",
		type: "Quiz",
		submitDate: dayjs().add(3, 'day').valueOf(),
		dueDate: dayjs().add(7, 'day').valueOf(),
		closeDate: dayjs().add(12, 'day').valueOf(),
		mark: null
	},
	{
		id: "effects-of-history-resit-1",
		title: "Effects of History - Resit",
		type: "Assignment",
		submitDate: dayjs("Thursday, 10 April 2025").valueOf(),
		dueDate: dayjs("Thursday, 10 April 2025").valueOf(),
		closeDate: dayjs("Thursday, 17 April 2025").valueOf(),
		mark: null
	},
	{
		id: "guide-to-prayer-1",
		title: "Guide to Prayer",
		type: "Discussion",
		submitDate: dayjs("Sunday, 13 April 2025").valueOf(),
		dueDate: dayjs("Monday, 7 April 2025").valueOf(),
		closeDate: dayjs("Monday, 14 April 2025").valueOf(),
		mark: "100%"
	},
	{
		id: "language-quiz-2",
		title: "Language Quiz",
		type: "Quiz",
		submitDate: dayjs("Sunday, 13 April 2025").valueOf(),
		dueDate: dayjs("Monday, 7 April 2025").valueOf(),
		closeDate: dayjs("Monday, 14 April 2025").valueOf(),
		mark: "50%"
	},
	{
		id: "20th-century-history-1",
		title: "20th Century History",
		type: "Assignment",
		submitDate: dayjs().valueOf(),
		dueDate: dayjs().subtract(5, 'day').valueOf(),
		closeDate: dayjs().subtract(4, 'day').valueOf(),
		mark: "79%"
	},
	{
		id: "event-analysis-1",
		title: "Event Analysis",
		type: "Assignment",
		submitDate: null,
		dueDate: dayjs().subtract(1, 'day').valueOf(),
		closeDate: dayjs().add(5, 'day').valueOf(),
		mark: null
	},
	{
		id: "brief-history-1",
		title: "Brief History",
		type: "Quiz",
		submitDate: dayjs().valueOf(),
		dueDate: dayjs().add(5, 'day').valueOf(),
		closeDate: dayjs().add(10, 'day').valueOf(),
		mark: null
	}
]

export default async function TeacherClassAssignments(props: AssignmentsProps) {
    const query: string = (await props.searchParams).query?.toString() || '';
    const viewMode: ViewMode = (await props.searchParams).view?.toString() as ViewMode || 'date';	

	const filteredUpcoming = () => {
		// Returns the upcoming assignments.
		if (!query) {
			return assignments.filter((assignment: Assignment) => (dayjs(assignment.dueDate).isAfter(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs())))
		}

		// Returns the upcoming assignments that have been filtered by the search query
		return assignments.filter((assignment: Assignment) => 
			(assignment.title.toLowerCase().includes(query) || assignment.type.toLowerCase().includes(query))
			&&
			(dayjs(assignment.dueDate).isAfter(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs()))
		)
	}

	const filteredPrevious = () => {
		// Returns the full array, if the query is not avaliable
		if (!query) {
			return assignments.filter((assignment: Assignment) => (dayjs(assignment.dueDate).isBefore(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs())))
		}

		// Filters the array to have items that are related to query and is before today. 
		return assignments.filter((assignment: Assignment) => 
			(assignment.title.toLowerCase().includes(query) || assignment.type.toLowerCase().includes(query))
			&&
			(dayjs(assignment.dueDate).isBefore(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs()))	
		)
	}

    return (
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <PageHeader title="Assignments">
				{/* TODO: Add a modal for new lesson */}
				<a 
					className="flex justify-between rounded-md items-center w-50 sm:w-40 lg:w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
				>
					<PlusIcon className="size-4"/>

					<p className="text-sm sm:text-base"> Add Assignment </p>
				</a>
			</PageHeader>
            
            <div className="flex-1 border border-gray-400 p-4 rounded-lg">
				<div className="flex flex-col sm:flex-col lg:flex-row gap-4 w-full sm:w-auto lg:w-auto justify-between mb-3 sm:mb-4 lg:mb-5">
					<SearchBar placeholder="Search for Assignments..."/>
					<ViewToggle currentView={viewMode}/>
				</div>

                {/* Assignment Tables */}
                <AssignmentTable
                    assignments={filteredUpcoming()}
                    title="Upcoming Assignments"
					viewMode={viewMode}
                />
                
                <AssignmentTable
                    assignments={filteredPrevious()}
                    title="Previous Assignments"
					viewMode={viewMode}
                />
            </div>
        </div>
    )
}