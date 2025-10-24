"use client"

import dayjs from "dayjs"
import Link from "next/link"
import { useState } from "react"
import Assignment from "@/interfaces/assignment";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface ResultsTableProps {
    assignments: Assignment[]

    title: string
}

export default function ResultsTable (props: ResultsTableProps) {
    const [tableExpanded, setTableExpanded] = useState<boolean>(true)
    
    return (
        <div className="mb-6">
            <button
                onClick={() => setTableExpanded(!tableExpanded)}
                className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors cursor-pointer"
            >
                <span className={`inline-block transition-transform ${tableExpanded ? 'rotate-0' : '-rotate-90'}`}>
                    <ChevronDownIcon className="w-4 h-4"></ChevronDownIcon>
                </span>

                <span className="font-medium text-sm">{props.title}</span>
            </button>

            {tableExpanded && (
                <div className="border border-gray-300 rounded overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-100 border-b border-gray-300">
                                <th className="text-left w-60 px-4 py-3 text-sm font-semibold text-gray-700">Result Title</th>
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
                                props.assignments.map((assignment: Assignment, index: number) => (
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
                                                <p className={`border p-0.5 px-2 max-w-40 text-center border-emerald-300 rounded-sm bg-emerald-200`}>
                                                    {dayjs.unix(assignment.submitDate).format('dddd, MMMM D')}
                                                </p>
                                            </td>
                                        :
                                            // If the assignment has not been submitted, display a message with no submission status.
                                            <td className="px-4 py-3 text-sm">
                                                <p className="border p-0.5 px-2 max-w-40 text-center border-red-400 rounded-sm bg-red-300">
                                                    No Submission    
                                                </p>
                                            </td>
                                        }

                                        {
                                        assignment.gradedDate != null
                                        ?
                                            // If the assignment has been graded, display a message with the date of grading.
                                            <td className="px-4 py-3 text-sm">
                                                <p className={`border p-0.5 px-2 max-w-40 text-center border-emerald-300 rounded-sm bg-emerald-200`}>
                                                    {dayjs.unix(assignment.gradedDate).format('dddd, MMMM D')}
                                                </p>
                                            </td>
                                        :
                                            // If the assignment has not been graded, display a message with no submission status.
                                            <td className="px-4 py-3 text-sm">
                                                <p className="border p-0.5 px-2 max-w-40 text-center border-red-400 rounded-sm bg-red-300">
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
                                ))  
                                :
                                // If not, show an empty message
                                <tr className={`border-b border-gray-200 hover:bg-blue-50 transition-colors`}>
                                    <td colSpan={4} className="px-4 py-3 text-sm text-center text-gray-500">
                                        No assignments to display.
                                    </td>
                                </tr>    
                            }
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}