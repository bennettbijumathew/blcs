"use client"

import dayjs from "dayjs"
import Link from "next/link"
import { useState } from "react"
import Assignment from "@/interfaces/assignment";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface AssignmentTableProps {
    assignments: Assignment[]
    title: string
}

export default function AssignmentTable (props: AssignmentTableProps) {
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
                                <th className="text-left px-4 py-3 w-1/3 text-sm font-semibold text-gray-700">Assignment Title</th>
                                <th className="text-left px-4 py-3 w-1/3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
                                <th className="text-left px-4 py-3 w-1/3 text-sm font-semibold text-gray-700">Assignment Close Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                props.assignments.length > 0
                                ?
                                props.assignments.map((assignment: Assignment, index: number) => (
                                    <tr key={assignment.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                                        <td className="px-4 py-3 text-sm">
                                            <Link
                                                href={assignment.link != null ? assignment.link : ""}
                                                className="text-blue-600 hover:underline cursor-pointer"
                                                target="_blank"
                                            >
                                                {assignment.title}
                                            </Link>
                                        </td>

                                        {
                                            assignment.dueDate != null
                                            ?
                                            // If the assignment has a due date, display a message with the due date.
                                            <td className="px-4 py-3 text-sm">
                                                {dayjs.unix(assignment.dueDate).format('dddd, MMMM D, hh:mmA')}
                                            </td>
                                            :
                                            // If the assignment has not been submitted, display a message with no due date.
                                            <td className="px-4 py-3 text-sm">
                                                No Submission    
                                            </td>
                                        }

                                        {
                                            assignment.closeDate != null
                                            ?
                                            // If the assignment has a closing date, display a message with the closing date.
                                            <td className="px-4 py-3 text-sm">
                                                {dayjs.unix(assignment.closeDate).format('dddd, MMMM D, hh:mmA')}
                                            </td>
                                            :
                                            // If the assignment has no closing date, display a message with no due date.
                                            <td className="px-4 py-3 text-sm">
                                                <p className="border p-0.5 text-center border-red-400 rounded-sm bg-red-300">
                                                    No Submission    
                                                </p>
                                            </td>
                                        }
                                    </tr>
                                ))
                                :
                                <tr className={`border-b border-gray-200 hover:bg-blue-50 transition-colors`}>
                                    <td colSpan={5} className="px-4 py-3 text-sm text-left text-gray-500">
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