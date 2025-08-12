import SearchBar from "@/components/teacher/page/search-bar"
import AssignmentTable from "@/components/teacher/results/results-table"
import ViewToggle from "@/components/teacher/results/view-toggle"
import { ChevronLeftIcon } from "@heroicons/react/24/solid"
import dayjs from "dayjs"
import Link from "next/link"

// Interfaces that are used throughout the code.
interface StudentResultsProps {
    params: Promise<{ studentId: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

interface Student {
    id: string
    firstName: string
    lastName: string
    color: string
    progress: number
};

// interface Assignment {
// 	id: string 
// 	title: string
// 	type: string
// 	dueDate: string
// 	closeDate: string
// 	mark: string
// }

type ViewMode = "type" | "date"


// Sample data
// const upcomingAssignments: Assignment[] = [
// 	{
// 		id: "origins-of-language-1",
// 		title: "Origins of Language",
// 		type: "Discussion",
// 		submitDate: "Monday, 7 April 2025",
// 		dueDate: "Monday, 7 April 2025",
// 		closeDate: "Monday, 14 April 2025",
// 		mark: "-/2"
// 	},
// 	{
// 		id: "language-quiz-1",
// 		title: "Language Quiz",
// 		type: "Quiz",
// 		dueDate: "Monday, 7 April 2025",
// 		closeDate: "Monday, 14 April 2025",
// 		mark: "-/2"
// 	},
// 	{
// 		id: "effects-of-history-1",
// 		title: "Effects of History",
// 		type: "Assignment",
// 		dueDate: "Tuesday, 8 April 2025",
// 		closeDate: "Tuesday, 15 April 2025",
// 		mark: "-/34"
// 	},
// 	{
// 		id: "history-quiz-1",
// 		title: "History Quiz",
// 		type: "Quiz",
// 		dueDate: "Thursday, 10 April 2025",
// 		closeDate: "Thursday, 17 April 2025",
// 		mark: "-/2"
// 	},
// 	{
// 		id: "effects-of-history-resit-1",
// 		title: "Effects of History - Resit",
// 		type: "Assignment",
// 		dueDate: "Thursday, 10 April 2025",
// 		closeDate: "Thursday, 17 April 2025",
// 		mark: "-/40"
// 	}
// ]

// const previousAssignments: Assignment[] = [
// 	{
// 		id: "guide-to-prayer-1",
// 		title: "Guide to Prayer",
// 		type: "Discussion",
// 		dueDate: "Monday, 7 April 2025",
// 		closeDate: "Monday, 14 April 2025",
// 		mark: "2/2"
// 	},
// 	{
// 		id: "language-quiz-2",
// 		title: "Language Quiz",
// 		type: "Quiz",
// 		dueDate: "Monday, 7 April 2025",
// 		closeDate: "Monday, 14 April 2025",
// 		mark: "1/2"
// 	},
// 	{
// 		id: "20th-century-history-1",
// 		title: "20th Century History",
// 		type: "Assignment",
// 		dueDate: "Tuesday, 8 April 2025",
// 		closeDate: "Tuesday, 15 April 2025",
// 		mark: "27/34"
// 	},
// 	{
// 		id: "event-analysis-1",
// 		title: "Event Analysis",
// 		type: "Assignment",
// 		dueDate: "Thursday, 10 April 2025",
// 		closeDate: "Thursday, 17 April 2025",
// 		mark: "-/2"
// 	},
// 	{
// 		id: "brief-history-1",
// 		title: "Brief History",
// 		type: "Quiz",
// 		dueDate: "Thursday, 10 April 2025",
// 		closeDate: "Thursday, 17 April 2025",
// 		mark: "-/40"
// 	}
// ]

interface Assignment {
	id: string 
	title: string
	type: string
	submitDate: number | null
	dueDate: number
	closeDate: number
	mark: string | null
}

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
        submitDate: dayjs("Wednesday, 16 April 2025").valueOf(),
        dueDate: dayjs("Thursday, 10 April 2025").valueOf(),
        closeDate: dayjs("Thursday, 17 April 2025").valueOf(),
        mark: null
    }
]

const studentsArray: Student[] = [
    { id: '1', firstName: "Alice", lastName: "Johnson", color: "bg-blue-500", progress: 82 },
    { id: '2', firstName: "Ben", lastName: "Smith", color: "bg-green-400", progress: 68 },
    { id: '3', firstName: "Carmen", lastName: "Lee", color: "bg-red-300", progress: 91 },
    { id: '4', firstName: "Dylan", lastName: "Tran", color: "bg-yellow-500", progress: 76 },
    { id: '5', firstName: "Ella", lastName: "Brown", color: "bg-purple-600", progress: 59 },
    { id: '6', firstName: "Finn", lastName: "Nguyen", color: "bg-pink-400", progress: 45 },
    { id: '7', firstName: "Grace", lastName: "Wilson", color: "bg-indigo-500", progress: 93 },
    { id: '8', firstName: "Henry", lastName: "Kim", color: "bg-orange-400", progress: 71 },
    { id: '9', firstName: "Isla", lastName: "Clark", color: "bg-teal-300", progress: 64 },
    { id: '10', firstName: "Jack", lastName: "Lopez", color: "bg-emerald-500", progress: 87 },
    { id: '11', firstName: "Kara", lastName: "Hall", color: "bg-cyan-400", progress: 52 },
    { id: '12', firstName: "Liam", lastName: "Baker", color: "bg-lime-500", progress: 95 },
    { id: '13', firstName: "Maya", lastName: "Adams", color: "bg-rose-400", progress: 33 },
    { id: '14', firstName: "Noah", lastName: "Rivera", color: "bg-fuchsia-500", progress: 78 },
    { id: '15', firstName: "Olivia", lastName: "Torres", color: "bg-sky-400", progress: 84 },
    { id: '16', firstName: "Parker", lastName: "Perez", color: "bg-amber-500", progress: 67 },
    { id: '17', firstName: "Quinn", lastName: "Stewart", color: "bg-violet-400", progress: 48 },
    { id: '18', firstName: "Riley", lastName: "Garcia", color: "bg-gray-500", progress: 73 },
    { id: '19', firstName: "Sophie", lastName: "Martinez", color: "bg-zinc-400", progress: 89 },
    { id: '20', firstName: "Theo", lastName: "Robinson", color: "bg-neutral-500", progress: 58 },
    { id: '21', firstName: "Uma", lastName: "Walker", color: "bg-stone-400", progress: 36 },
    { id: '22', firstName: "Victor", lastName: "Young", color: "bg-slate-500", progress: 61 },
    { id: '23', firstName: "Willow", lastName: "Green", color: "bg-yellow-300", progress: 96 },
    { id: '24', firstName: "Xavier", lastName: "Carter", color: "bg-indigo-400", progress: 88 }
];

const pageLink = "/teacher/class/results"

// Finds a student that have the same id
async function getStudentData(id: string) {
    return studentsArray.find((student) => student.id == id)
}

export default async function TeacherStudentResultsPage(props: StudentResultsProps) {
    const query: string = (await props.searchParams).query?.toString() || '';
    const student = await getStudentData((await props.params).studentId)
    const viewMode: ViewMode = (await props.searchParams).view?.toString() as ViewMode || 'date';	

    const filteredUpcoming = () => {
        console.log(assignments)
        console.log(assignments[0].closeDate)
        
		if (!query) {
			return assignments
		}

		return assignments.filter((assignment: Assignment) => 
			(assignment.title.toLowerCase().includes(query) || assignment.type.toLowerCase().includes(query))
            &&
            dayjs(assignment.submitDate).isAfter(dayjs())
		)
	}

	const filteredPrevious = () => {
		if (!query) {
			return assignments
		}

		return assignments.filter((assignment: Assignment) => 
			(assignment.title.toLowerCase().includes(query) || assignment.type.toLowerCase().includes(query))
            &&
            dayjs(assignment.submitDate).isBefore(dayjs())
		)
	}

    // If student info couldn't be retrieved, shows a not found page. 
    if (student == null) {
        return (    
            <div className="flex-1 flex flex-col border border-gray-400 rounded-md items-center justify-center">            
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Student Not Found</h1>
                <p className="text-gray-600 mb-6">The student you&apos;re looking for doesn&apos;t exist or may have been removed.</p>

                <Link
                    className="flex w-50 justify-between rounded-md items-center p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
                    href={`${pageLink}`}				
                >
                    <ChevronLeftIcon className="size-4"/>
                    <p className="text-sm sm:text-base">Back to Results</p>
                </Link>
            </div>
        )
    }

    return (
        <>
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                <h1 className="font-bold text-lg">
                    {`${student.firstName} ${student.lastName}'s Results View`}
                </h1>
            </div>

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
        </>
    )
}