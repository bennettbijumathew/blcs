import { PlusIcon } from "@heroicons/react/24/outline"
import PageHeader from "@/components/teacher/page/page-header"
import AssignmentTable from "@/components/teacher/assignments/assignment-table"
import SearchBar from "@/components/teacher/page/search-bar"
import ViewToggle from "@/components/teacher/assignments/view-toggle"

// Interfaces that are used throughout the code.
interface AssignmentsProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
};


interface Assignment {
	id: string 
	title: string
	type: string
	dueDate: string
	closeDate: string
	mark: string
}

type ViewMode = "type" | "date"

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

export default async function TeacherClassAssignments(props: AssignmentsProps) {
    const query: string = (await props.searchParams).query?.toString() || '';
    const viewMode: ViewMode = (await props.searchParams).view?.toString() as ViewMode || 'date';	

	const filteredUpcoming = () => {
		if (!query) {
			return upcomingAssignments
		}

		return upcomingAssignments.filter((assignment: Assignment) => 
			assignment.title.toLowerCase().includes(query) ||
			assignment.type.toLowerCase().includes(query)
		)
	}

	const filteredPrevious = () => {
		if (!query) {
			return previousAssignments
		}

		return previousAssignments.filter((assignment: Assignment) => 
			assignment.title.toLowerCase().includes(query) ||
			assignment.type.toLowerCase().includes(query)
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