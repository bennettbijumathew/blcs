export const dynamic = "force-dynamic";

import PageHeader from "@/components/student/page/header"
import SearchBar from "@/components/common/search/search-bar"
import dayjs from "dayjs"
import Assignment from "@/interfaces/assignment";
import { cookies } from "next/headers";
import ResultsTable from "@/components/student/results/results-table";

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// Interfaces that are used throughout the code.
interface AssignmentsProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
};

// This function gets the results of a student in a class from the ExpressJS API Route.
async function getResults(classId: string, userId: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/class/${classId}/${userId}/results`)
        const data = await response.json()
        const studentGrades: Assignment[] = [] 
        
        // Checks if there are no grade items and returns an empty array
        if (data.gradeitems == null) {
            return []
        }

        // Formats the grade items into the student's grades array
        for (let i = 0; i < data.gradeitems.length; i++) {
            if (data.gradeitems[i].itemmodule == "assign") {
                studentGrades.push({
                    id: data.gradeitems[i].cmid,
                    title: data.gradeitems[i].itemname,    
                    gradedDate: data.gradeitems[i].gradedategraded,
                    submitDate: data.gradeitems[i].gradedatesubmitted,
                    mark: data.gradeitems[i].percentageformatted,
                    link: `${process.env.MOODLE_LINK}/mod/assign/view.php?id=${data.gradeitems[i].cmid}`
                })
            }
        }
                
        // Returns the formatted student grades.
        return studentGrades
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
    const userId = cookieStore.get('moodleId')?.value || ''
    
    // Gets the search query from the URL search parameters
    const query: string = (await props.searchParams).query?.toString() || '';

    // Fetches the class assignments
    const assignments = await getResults(classId, userId); 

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
            <PageHeader title="Results">
                <SearchBar placeholder="Search for Results"/>
            </PageHeader>
            
            <div className="flex-1 border border-gray-400 p-4 rounded-lg">                
                <ResultsTable
                    assignments={filteredUpcoming()}
                    title="Upcoming Assignments"
                />
                <ResultsTable
                    assignments={filteredPrevious()}
                    title="Previous Assignments"
                />
            </div>
        </div>
    )
}