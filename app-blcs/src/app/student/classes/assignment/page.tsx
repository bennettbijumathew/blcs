export const dynamic = "force-dynamic";

import PageHeader from "@/components/student/page/header"
import AssignmentTable from "@/components/student/assignments/assignment-table"
import SearchBar from "@/components/common/search/search-bar"
import dayjs from "dayjs"
import Assignment from "@/interfaces/assignment";
import { cookies } from "next/headers";

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// Interfaces that are used throughout the code.
interface AssignmentsProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
};

// This function fetches the class' assignment data from Moodle through the ExpressJS API Route.
async function getClassAssignments(classId: string) {
	// This section of the code runs when there is no issues in running that piece of code.
	try {
		const response = await fetch(`${apiLink}/class/${classId}/assignments`)
		const data = await response.json()
		const assignmentList: Assignment[] = []

		for (let i = 0; i < data.length; i++) {      
			assignmentList.push({
				id: data[i].cmid,
				title: data[i].name,
				dueDate: data[i].duedate,
				closeDate: data[i].gradingduedate,
				link: `${process.env.NEXT_PUBLIC_MOODLE_LINK}/mod/assign/view.php?id=${data[i].cmid}`
			})
		}
		
		return assignmentList;
	} 

	// This section of the code runs when there is an issue with the code.
	catch (error) {
		console.error(error);
		return [];
	}
}

export default async function StudentClassAssignments(props: AssignmentsProps) {
	// Gets the class id from the cookies
	const cookieStore = await cookies()
	const classId = cookieStore.get('currentClassId')?.value || ''

	// Gets the search query from the URL search parameters
    const query: string = (await props.searchParams).query?.toString() || '';

	// Fetches the class assignments
	const assignments = await getClassAssignments(classId); 

	const filteredUpcoming = () => {
		// Returns the upcoming assignments.
		if (!query) {
			return assignments.filter((assignment: Assignment) => (dayjs(assignment.dueDate).isAfter(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs())))
		}

		// Returns the upcoming assignments that have been filtered by the search query
		return assignments.filter((assignment: Assignment) => 
			(assignment.title.toLowerCase().includes(query))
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
			(assignment.title.toLowerCase().includes(query))
			&&
			(dayjs(assignment.dueDate).isBefore(dayjs()) || dayjs(assignment.dueDate).isSame(dayjs()))	
		)
	}

    return (
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <PageHeader title="Assignments">
				<SearchBar placeholder="Search for Assignments..."/>
			</PageHeader>
            
            <div className="flex-1 border border-gray-400 p-4 rounded-lg">
                {/* Assignment Tables */}
                <AssignmentTable
                    assignments={filteredUpcoming()}
                    title="Upcoming Assignments"
                />
                
                <AssignmentTable
                    assignments={filteredPrevious()}
                    title="Previous Assignments"
                />
            </div>
        </div>
    )
}