import SearchBar from "@/components/teacher/page/search-bar"
import ResultsTable from "@/components/teacher/results/results-table"
import Assigmnent from "@/interfaces/assignment";
import { cookies } from "next/headers";

// Interfaces that are used throughout the code.
interface StudentResultsProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
    params: Promise<{ studentId: string }>
}

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

async function getStudentAssignmentGrades(classId: string, userId: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/class/${classId}/${userId}/results`)
        const data = await response.json()
        const studentGrades: Assigmnent[] = [] 
        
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
                    link: `${process.env.NEXT_PUBLIC_MOODLE_LINK}/mod/assign/view.php?id=${data.gradeitems[i].cmid}`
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

async function getStudentName(classId: string, userId: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/class/${classId}/${userId}/results`)
        const data = await response.json()
        const studentName: string = data.userfullname
        
        return studentName
    }

    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}

export default async function TeacherStudentResultsPage(props: StudentResultsProps) {
    // Using the classId stored in the cookies, and the studentId from the URL params to get the student's grades.
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''
    const studentId = (await props.params).studentId.toString()
    
    // Variable used for getting the search query from the search bar.
    const query: string = (await props.searchParams).query?.toString() || '';
    
    // This is used as variables to showcase the student's assignments and name. 
    const studentGrades = await getStudentAssignmentGrades(classId, studentId)
    const studentName = await getStudentName(classId, studentId)

    
    // Filters the grades based on the search query.
    const filteredGrades = () => {
        if (!query) {
            return studentGrades;
        }

        return studentGrades.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
    }

    // If student info couldn't be retrieved, shows a not found page. 
    if (studentName == null || studentName == "") {
        return (
            <>
                <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                    <h1 className="font-bold text-lg"> 
                        Result View
                    </h1>
                </div>

                <div className="h-full flex flex-col items-center justify-center">
                    <h1 className="text-2xl font-bold text-gray-800">Student Not Found</h1>
                    <p className="text-gray-600 mb-6">The student you&apos;re looking for doesn&apos;t exist or may have been removed.</p>
                </div>
            </>
        )
    }

    // Shows a table of results.
    return (
        <>
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                <h1 className="font-bold text-lg">
                    {`${studentName}'s Results View`}
                </h1>
            </div>

            <div className="flex flex-col sm:flex-col lg:flex-row gap-4 w-full sm:w-auto lg:w-auto justify-between mb-3 sm:mb-4 lg:mb-5">
                <SearchBar placeholder="Search for Assignments..."/>
            </div>

            {/* Assignment Tables */}
            <ResultsTable
                assignments={filteredGrades()}
                title="Upcoming Assignments"
            />
        </>
    )
}