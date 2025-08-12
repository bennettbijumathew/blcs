"use client"

import dayjs from "dayjs"
import { create } from "domain"
import Link from "next/link"
import { useState } from "react"

interface AssignmentTableProps {
    assignments: Assignment[]
    title: string
    viewMode: ViewMode
}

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

const pageLink = '/teacher/class/assignments/'

const groupByType = (assignments: Assignment[]): Record<string, Assignment[]> => {
    const grouped = assignments.reduce((acc: Record<string, Assignment[]>, assignment: Assignment) => {
        if (!acc[assignment.type]) {
            acc[assignment.type] = []
        }

        acc[assignment.type].push(assignment)
        
        return acc
    }, {})
    
    // Sort types in preferred order
    const typeOrder: string[] = ['Assignment', 'Quiz', 'Discussion']
    const sortedGrouped: Record<string, Assignment[]> = {}
    
    typeOrder.forEach((type: string) => {
        if (grouped[type]) {
            sortedGrouped[type] = grouped[type]
        }
    })
    
    return sortedGrouped
}

export default function AssignmentTable (props: AssignmentTableProps) {
    const [tableExpanded, setTableExpanded] = useState<boolean>(true)
    
    if (props.viewMode === "type") {
        const groupedAssignments: Record<string, Assignment[]> = groupByType(props.assignments)
        
        return (
            <div className="mb-6">
                <button
                    onClick={() => setTableExpanded(!tableExpanded)}
                    className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
                >
                    <span className={`inline-block transition-transform ${tableExpanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
                    <span className="font-medium text-sm">{props.title}</span>
                </button>

                {tableExpanded && (
                    <div className="space-y-4">
                        {Object.entries(groupedAssignments).map(([type, typeAssignments]) => (
                            <div key={type} className="border border-gray-300 rounded overflow-hidden">
                                <div className="bg-blue-50 border-b border-gray-300 px-4 py-2">
                                    <h3 className="font-semibold text-sm text-gray-800 text-center">{type} ({typeAssignments.length})</h3>
                                </div>

                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-100 border-b border-gray-300">
                                            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
                                            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
                                            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Close Date</th>
                                            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {typeAssignments.map((assignment: Assignment, index: number) => (
                                            <tr key={assignment.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                                                <td className="px-4 py-3 text-sm">
                                                    <Link 
                                                        href={`${assignment.id}`}
                                                        className="text-blue-600 hover:underline cursor-pointer"
                                                    >
                                                        {assignment.title}
                                                    </Link>
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{assignment.dueDate}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700">{assignment.closeDate}</td>
                                                <td className="px-4 py-3 text-sm text-gray-700 font-medium">{assignment.mark}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )
    }

    // Default date view (original table)
    return (
        <div className="mb-6">
            <button
                onClick={() => setTableExpanded(!tableExpanded)}
                className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
            >
                <span className={`inline-block transition-transform ${tableExpanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
                <span className="font-medium text-sm">{props.title}</span>
            </button>

            {tableExpanded && (
                <div className="border border-gray-300 rounded overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-100 border-b border-gray-300">
                                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
                                <th className="text-left w-30 px-4 py-3 text-sm font-semibold text-gray-700">Type</th>
                                <th className="text-left w-50 px-4 py-3 text-sm font-semibold text-gray-700">Due Date</th>
                                <th className="text-left w-50 px-4 py-3 text-sm font-semibold text-gray-700">Close Date</th>
                                <th className="text-left w-50 px-4 py-3 text-sm font-semibold text-gray-700">Submitted Date</th>
                                <th className="text-left w-30 px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                props.assignments.length > 0
                                ?
                                props.assignments.map((assignment: Assignment, index: number) => {
                                    const submitDate = dayjs(assignment.submitDate)
                                    const dueDate = dayjs(assignment.dueDate)
                                    const closeDate = dayjs(assignment.closeDate)

                                    return (
                                        <tr 
                                            key={assignment.id} 
                                            className={`
                                                border-b border-gray-200 hover:bg-blue-50 transition-colors
                                                ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                                        `}>
                                            <td className="px-4 py-3 text-sm">
                                                <Link 
                                                    href={`${pageLink}${assignment.id}`}
                                                    className="text-blue-600 hover:underline cursor-pointer"
                                                >
                                                    {assignment.title}
                                                </Link>
                                            </td>

                                            <td className="px-4 py-3 text-sm text-gray-700">{assignment.type}</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">{dueDate.format('dddd, MMMM D')}</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">{closeDate.format('dddd, MMMM D')}</td>
                                            
                                            {
                                                assignment.submitDate != null
                                                ?
                                                <td className="px-4 py-3 text-sm">
                                                    <p className={`
                                                        border p-0.5 text-center
                                                        ${(submitDate.isBefore(dueDate) || submitDate.isSame(assignment.dueDate)) ? 'border-emerald-300 rounded-sm bg-emerald-200' : 'border-red-400 rounded-sm bg-red-300' }
                                                    `}>
                                                        {submitDate.format('dddd, MMMM D')}
                                                    </p>
                                                </td>
                                                :
                                                <td className="px-4 py-3 text-sm">
                                                    <p className="border p-0.5 text-center border-yellow-300 rounded-sm bg-yellow-200">
                                                        No Submission    
                                                    </p>
                                                </td>
                                            }

                                            {
                                                assignment.mark != null
                                                ?
                                                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.mark}</td>
                                                :
                                                    <td className="px-4 py-3 text-sm text-gray-700">-</td>
                                            }
                                        </tr>
                                    )
                                })
                                :
                                <tr className={`border-b border-gray-200 hover:bg-blue-50 transition-colors`}>
                                    <td colSpan={6} className="px-4 py-3 text-sm text-center text-gray-500">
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

