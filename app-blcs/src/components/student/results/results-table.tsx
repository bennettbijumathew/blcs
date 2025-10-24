"use client"

import dayjs from "dayjs"
import Link from "next/link"
import Assignment from "@/interfaces/assignment";

interface ResultsTableProps {
    assignments: Assignment[]
    title: string
}

export default function ResultsTable (props: ResultsTableProps) {
    const createRow = (assignment: Assignment, index: number) => {            
        return (
            <tr 
                key={assignment.id} 
                className={`
                    border-b border-gray-200 hover:bg-blue-50 transition-colors
                    ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                `}
            >
                <td className="px-4 py-3 text-sm">
                    <Link 
                        href={assignment.link != null ? assignment.link : ""}
                        className="text-blue-600 hover:underline cursor-pointer"
                    >
                        {assignment.title}
                    </Link>
                </td>

                {
                   assignment.submitDate != null
                   ?
                    // If the assignment has been submitted, display a message with the date of submission.
                    <td className="px-4 py-3 text-sm">
                        <p className={`border p-0.5 px-4 min-w-40 w-fit text-center border-emerald-300 rounded-sm bg-emerald-200`}>
                            {dayjs.unix(assignment.submitDate).format('dddd, MMMM D')}
                        </p>
                    </td>
                   :
                    // If the assignment has not been submitted, display a message with no submission status.
                    <td className="px-4 py-3 text-sm">
                        <p className="border p-0.5 px-4 min-w-40 w-fit text-center border-red-400 rounded-sm bg-red-300">
                            No Submission    
                        </p>
                    </td>
                }

                {
                   assignment.gradedDate != null
                   ?
                    // If the assignment has been graded, display a message with the date of grading.
                    <td className="px-4 py-3 text-sm">
                        <p className={`border p-0.5 px-4 min-w-40 w-fit text-center border-emerald-300 rounded-sm bg-emerald-200`}>
                            {dayjs.unix(assignment.gradedDate).format('dddd, MMMM D')}
                        </p>
                    </td>
                   :
                    // If the assignment has not been graded, display a message with no submission status.
                    <td className="px-4 py-3 text-sm">
                        <p className="border p-0.5 px-4 min-w-40 w-fit text-center border-red-400 rounded-sm bg-red-300">
                            No Submission    
                        </p>
                    </td>
                }

                {
                    assignment.mark != null
                    ?
                    // Shows the mark, if it has been given.
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.mark}</td>
                    :
                    // Hide the marks, as it has not been given.
                    <td className="px-4 py-3 text-sm text-gray-700">-</td>
                }
            </tr>
        )
    }

    return (
        <div className="mb-6">
            <div className="border border-gray-300 rounded overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-100 border-b border-gray-300">
                            <th className="text-left w-80 px-4 py-3 text-sm font-semibold text-gray-700">Result Title</th>
                            <th className="text-left w-50 px-4 py-3 text-sm font-semibold text-gray-700">Date of Submission</th>
                            <th className="text-left w-50 px-4 py-3 text-sm font-semibold text-gray-700">Date of Grading</th>
                            <th className="text-left w-30 px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            props.assignments.length > 0
                            ?
                            // If there are assignments, create rows for each assignment
                            props.assignments.map((assignment: Assignment, index: number) => createRow(assignment, index))
                            :
                            // If not, show an empty message
                            <tr className={`border-b border-gray-200 hover:bg-blue-50 transition-colors`}>
                                <td colSpan={6} className="px-4 py-3 text-sm text-center text-gray-500">
                                    No assignments to display.
                                </td>
                            </tr>    
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}