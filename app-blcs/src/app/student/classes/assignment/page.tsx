'use client'

import { useState } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import QuickAccessSidebar from "@/components/student/quick-access/sidebar"

interface Assignment {
  id: string 
  title: string
  type: string
  dueDate: string
  closeDate: string
  mark: string
}

type ViewMode = "type" | "date"

export default function AssignmentsDashboard() {
  const [upcomingExpanded, setUpcomingExpanded] = useState<boolean>(true)
  const [previousExpanded, setPreviousExpanded] = useState<boolean>(true)
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [viewMode, setViewMode] = useState<ViewMode>("date")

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

  const filteredUpcoming: Assignment[] = upcomingAssignments.filter((assignment: Assignment) =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredPrevious: Assignment[] = previousAssignments.filter((assignment: Assignment) =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Function to group assignments by type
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

  interface AssignmentTableProps {
    assignments: Assignment[]
    title: string
    expanded: boolean
    setExpanded: (expanded: boolean) => void
  }

  const AssignmentTable = ({ assignments, title, expanded, setExpanded }: AssignmentTableProps) => {
    if (viewMode === "type") {
      const groupedAssignments: Record<string, Assignment[]> = groupByType(assignments)
      
      return (
        <div className="mb-6">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
          >
            <span className={`inline-block transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
            <span className="font-medium text-sm">{title}</span>
          </button>

          {expanded && (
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
                              href={`/student/classes/assignment/${assignment.id}`}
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
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-2 mb-4 rounded w-full text-left hover:bg-gray-200 transition-colors"
        >
          <span className={`inline-block transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}>▼</span>
          <span className="font-medium text-sm">{title}</span>
        </button>

        {expanded && (
          <div className="border border-gray-300 rounded overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Type</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Close Date</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mark:</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((assignment: Assignment, index: number) => (
                  <tr key={assignment.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                    <td className="px-4 py-3 text-sm">
                      <Link 
                        href={`/student/classes/assignment/${assignment.id}`}
                        className="text-blue-600 hover:underline cursor-pointer"
                      >
                        {assignment.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.type}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.dueDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.closeDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 fonmt-edium">{assignment.mark}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  }

  return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>

      <div className="flex-1">
          {/* Header */}
          <div className="border border-gray-400 px-6 py-4 mb-6 rounded-lg">
            <div className="flex flex-col sm:flex-row lg:flex-row items-center justify-between">
              <h1 className="text-lg font-bold text-black">
                Assignments
              </h1>
              
              <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-4 w-full sm:w-auto lg:w-auto justify-between">
                {/* Search */}
                <div className="relative">
                  <span className="absolute left-1 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"><MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" /></span>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
                  />
                </div>
                
                {/* View Toggle Buttons */}
                <div className="flex bg-white border border-gray-300 rounded-md">
                  <button
                    onClick={() => setViewMode("type")}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      viewMode === "type" 
                      ? "bg-emerald-700 text-white" 
                      : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Show by Type
                  </button>
                  <button
                    onClick={() => setViewMode("date")}
                    className={`px-4 py-2 text-sm font-medium border-l border-gray-300 transition-colors ${
                      viewMode === "date" 
                      ? "bg-emerald-700 text-white" 
                      : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Show by Date
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Assignment Tables */}
          <div className="rounded-lg border border-gray-400 p-6">
            <AssignmentTable
              assignments={filteredUpcoming}
              title="Upcoming Assignments"
              expanded={upcomingExpanded}
              setExpanded={setUpcomingExpanded}
            />
            
            <AssignmentTable
              assignments={filteredPrevious}
              title="Previous Assignments"
              expanded={previousExpanded}
              setExpanded={setPreviousExpanded}
            />
          </div>
        </div>
    </div>
  )
}