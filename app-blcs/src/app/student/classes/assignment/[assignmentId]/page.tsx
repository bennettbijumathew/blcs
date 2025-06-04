'use client'

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { ChevronLeftIcon, CalendarIcon, ClockIcon, DocumentTextIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import QuickAccessSidebar from "@/components/student/quick-access/sidebar"

interface Assignment {
  id: string
  title: string
  type: string
  dueDate: string
  closeDate: string
  mark: string
  description?: string
  instructions?: string
  status: 'upcoming' | 'completed' | 'overdue'
}

// Mock data for demoing 
const allAssignments: Assignment[] = [
  {
    id: "origins-of-language-1",
    title: "Origins of Language",
    type: "Discussion",
    dueDate: "Monday, 7 April 2025",
    closeDate: "Monday, 14 April 2025",
    mark: "-/2",
    status: "upcoming",
    description: "Explore the fascinating origins and evolution of human language. This discussion will cover various theories about how language developed and its impact on human civilization.",
    instructions: "Write a 500-word response discussing at least two theories of language origin. Include citations from the required readings and respond to at least two classmate posts."
  },
  {
    id: "language-quiz-1",
    title: "Language Quiz",
    type: "Quiz",
    dueDate: "Monday, 7 April 2025",
    closeDate: "Monday, 14 April 2025",
    mark: "-/2",
    status: "upcoming",
    description: "Test your knowledge of basic linguistic concepts covered in weeks 1-3.",
    instructions: "This quiz consists of 10 multiple-choice questions. You have 30 minutes to complete it once started. Only one attempt is allowed."
  },
  {
    id: "effects-of-history-1",
    title: "Effects of History",
    type: "Assignment",
    dueDate: "Tuesday, 8 April 2025",
    closeDate: "Tuesday, 15 April 2025",
    mark: "-/34",
    status: "upcoming",
    description: "Analyze the long-term effects of a historical event on modern society.",
    instructions: "Choose a historical event from the provided list and write a 2000-word essay analyzing its effects on contemporary society. Include at least 8 academic sources and follow APA formatting guidelines."
  },
  {
    id: "guide-to-prayer-1",
    title: "Guide to Prayer",
    type: "Discussion",
    dueDate: "Monday, 7 April 2025",
    closeDate: "Monday, 14 April 2025",
    mark: "2/2",
    status: "completed",
    description: "Discussion on different prayer practices across various religious traditions.",
    instructions: "Compare and contrast prayer practices from at least three different religious traditions. Engage respectfully with classmate responses."
  },
  {
    id: "20th-century-history-1",
    title: "20th Century History",
    type: "Assignment",
    dueDate: "Tuesday, 8 April 2025",
    closeDate: "Tuesday, 15 April 2025",
    mark: "27/34",
    status: "completed",
    description: "Comprehensive analysis of major events in 20th century history.",
    instructions: "Write a detailed analysis of three major events from the 20th century and their interconnections. Essay should be 1500-2000 words with proper citations."
  }
]

export default function AssignmentDetail() {
  const params = useParams()
  const assignmentId = params.assignmentId as string
  const [assignment, setAssignment] = useState<Assignment | null>(null)
  const [loading, setLoading] = useState<boolean>(true)


  useEffect(() => {
    // Simulate API call
    const fetchAssignment = async () => {
      setLoading(true)
      // In a final app, make an API call here. Tbh tho idk how we plan to do database tings
      const foundAssignment = allAssignments.find(a => a.id === assignmentId)
      
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setAssignment(foundAssignment || null)
      setLoading(false)
    }

    if (assignmentId) {
      fetchAssignment()
    }
  }, [assignmentId])

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'quiz':
        return <ClockIcon className="w-5 h-5" />
      case 'assignment':
        return <DocumentTextIcon className="w-5 h-5" />
      case 'discussion':
        return <DocumentTextIcon className="w-5 h-5" />
      default:
        return <DocumentTextIcon className="w-5 h-5" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-1/3 mb-6"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!assignment) {
    return (
      <div className="min-h-screen p-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/student/classes/assignment"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
          >
            <ChevronLeftIcon className="w-5 h-5" />
            Back to Assignments
          </Link>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Assignment Not Found</h1>
            <p className="text-gray-600 mb-6">The assignment you&apos;re looking for doesn&apos;t exist or may have been removed.</p>
            <Link 
              href="/student/classes/assignment"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Return to Assignments
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>
    
      <div className="flex-1 border border-gray-400 rounded-lg p-6">
        <div>
          {/* Back Navigation */}
          <Link 
            href="/student/classes/assignment"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5" />
            Back to Assignments
          </Link>

          {/* If you find this section ugly, or wanna change something, feel free to do so. */}
          {/* Assignment Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getTypeIcon(assignment.type)}
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{assignment.title}</h1>
                  <p className="text-gray-600">{assignment.type}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(assignment.status)}`}>
                {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
              </span>
            </div>

            {/* Assignment Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Due Date</p>
                  <p className="text-sm text-gray-600">{assignment.dueDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Close Date</p>
                  <p className="text-sm text-gray-600">{assignment.closeDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DocumentTextIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Grade</p>
                  <p className="text-sm text-gray-600 font-medium">{assignment.mark}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Assignment Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="bg-white rounded-lg border border-gray-300 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {assignment.description || "No description available for this assignment."}
                </p>
              </div>

              {/* Instructions */}
              <div className="bg-white rounded-lg border border-gray-300 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Instructions</h2>
                <p className="text-gray-700 leading-relaxed">
                  {assignment.instructions || "No specific instructions provided."}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-gray-300 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {assignment.status === 'upcoming' && (
                    <>
                      <button className="w-full px-4 py-2 bg-emerald-700 text-white rounded-md hover:bg-green-700 transition-colors">
                        Start Assignment
                      </button>
                      <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                        Download Resources
                      </button>
                    </>
                  )}
                  {assignment.status === 'completed' && (
                    <>
                      <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                        View Submission
                      </button>
                      <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                        View Feedback
                      </button>
                    </>
                  )}
                  <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                    Contact Instructor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}