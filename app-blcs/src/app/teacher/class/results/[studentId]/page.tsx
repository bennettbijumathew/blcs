import PageHeader from "@/components/teacher/page/page-header"
import { ChevronLeftIcon } from "@heroicons/react/24/solid"
import Link from "next/link"

// Interfaces that are used throughout the code.
interface StudentResultsProps {
    params: Promise<{ studentId: string }>
}

interface Student {
    id: string
    firstName: string
    lastName: string
    color: string
    progress: number
};

// Sample Data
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
    const { studentId } = await props.params
    const student = await getStudentData(studentId)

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
		<div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header, with a placeholder picture */}
            <PageHeader title={`${student.firstName} ${student.lastName}'s Grades`}>
                <div className={`${student.color} rounded-full h-15 w-15`}/>
            </PageHeader>

			<main className="flex flex-col flex-grow justify-between border border-gray-400 rounded-lg p-4">
                <p> {studentId} </p>
            </main>
        </div>
    )
}