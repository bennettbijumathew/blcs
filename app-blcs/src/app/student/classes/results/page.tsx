'use client'

import { useState } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import QuickAccessSidebar from "@/components/student/quick-access/sidebar"

export default function AssignmentResults() {
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState("date") // "score" or "date"

  const assignments = [
    {
      title: "Guide to Prayer",
      dueDate: "Monday, 7 April 2025",
      submissionDate: "Monday, 14 April 2025",
      mark: "2/2",
      percentage: 100
    },
    {
      title: "Language Quiz",
      dueDate: "Monday, 7 April 2025",
      submissionDate: "Monday, 14 April 2025",
      mark: "1/2",
      percentage: 50
    },
    {
      title: "20th Century History",
      dueDate: "Tuesday, 8 April 2025",
      submissionDate: "Tuesday, 15 April 2025",
      mark: "27/34",
      percentage: 79
    },
    {
      title: "Event Analysis",
      dueDate: "Thursday, 10 April 2025",
      submissionDate: "Thursday, 17 April 2025",
      mark: "-/2",
      percentage: null
    },
    {
      title: "Brief History",
      dueDate: "Thursday, 10 April 2025",
      submissionDate: "Thursday, 17 April 2025",
      mark: "-/40",
      percentage: null
    }
  ]

  const filteredAssignments = assignments.filter(assignment =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Sort assignments based on view mode
  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    if (viewMode === "score") {
      // Sort by percentage (highest first), with null values at the end
      if (a.percentage === null && b.percentage === null) return 0
      if (a.percentage === null) return 1
      if (b.percentage === null) return -1
      return b.percentage - a.percentage
    }
    // Default: sort by date (implement date sorting here if needed)
    return 0
  })

  // Calculate summary statistics
  const completedAssignments = assignments.filter(a => a.percentage !== null)
  const discussionsCount = assignments.filter(a => a.title.includes("Guide") || a.title.includes("Discussion")).length
  const assignmentsCount = assignments.filter(a => a.title.includes("History") || a.title.includes("Analysis")).length
  
  const discussionsPercentage = discussionsCount > 0 ? Math.round((completedAssignments.filter(a => a.title.includes("Guide") || a.title.includes("Discussion")).reduce((sum, a) => sum + (a.percentage || 0), 0) / discussionsCount)) : 0
  const assignmentsPercentage = assignmentsCount > 0 ? Math.round((completedAssignments.filter(a => a.title.includes("History") || a.title.includes("Analysis")).reduce((sum, a) => sum + (a.percentage || 0), 0) / assignmentsCount)) : 0
  const totalPercentage = completedAssignments.length > 0 ? Math.round(completedAssignments.reduce((sum, a) => sum + a.percentage, 0) / completedAssignments.length) : 0

  return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>

      <div className="flex-1">
        {/* Header */}
        <div className="rounded-lg border border-gray-400 p-6 mb-3 sm:mb-4 lg:mb-5">
          <div className="flex flex-col sm:flex-row lg:flex-row items-center justify-between mb-4">
            <h1 className="flex-1 text-xl font-semibold text-gray-900">Results</h1>
            
            <div className="flex-1 flex-col sm:flex-row lg:flex-row flex flex-wrap content-center justify-end gap-4">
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
                  onClick={() => setViewMode("score")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    viewMode === "score" 
                      ? "bg-emerald-700 text-white" 
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  Show by Score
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

          {/* Results Table */}
          <div className="border border-gray-300 rounded overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-100 border-b border-gray-300">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Title</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Due Date</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Assignment Submission</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mark</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {sortedAssignments.map((assignment, index) => (
                  <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {assignment.title}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.dueDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{assignment.submissionDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 font-medium">{assignment.mark}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                      {assignment.percentage !== null ? `${assignment.percentage}%` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="rounded-lg border border-gray-400 p-4">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-700">Discussions</span>
              <span className="text-sm font-medium text-gray-900">{discussionsPercentage}%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-700">Assignments</span>
              <span className="text-sm font-medium text-gray-900">{assignmentsPercentage}%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b-2 border-gray-300">
              <span className="text-sm font-semibold text-gray-900">Total</span>
              <span className="text-sm font-semibold text-gray-900">{totalPercentage}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}