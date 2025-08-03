// Uncomment some code for the reset button (Only for demonstration purpose only)
"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  PlusIcon,
  ExclamationTriangleIcon,
  EnvelopeIcon, // Add this import
} from "@heroicons/react/24/outline"

import {
  getAllAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
  markAllAnnouncementsAsRead,
  resetAnnouncementsToDefault,
  type AnnouncementContent,
} from "./announcements-data"
import PageHeader from "@/components/teacher/page/header"

// Update the Announcement interface
interface Announcement {
  id: string
  title: string
  date: string
  author: string
  type: "Important" | "Tasks" | "Assignments" | "Notices"
  priority: "normal" | "important"
  read: boolean // Add read status
}

type FilterOption = "All" | "Important" | "Tasks" | "Assignments" | "Notices"

// Create Announcement Modal Component
function CreateAnnouncementModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    title: string,
    content: string,
    type: "Important" | "Tasks" | "Assignments" | "Notices",
    priority: "normal" | "important",
  ) => void
}) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [type, setType] = useState<"Important" | "Tasks" | "Assignments" | "Notices">("Notices")
  const [priority, setPriority] = useState<"normal" | "important">("normal")

  const handleSubmit = () => {
    if (title.trim() && content.trim()) {
      onSubmit(title, content, type, priority)
      setTitle("")
      setContent("")
      setType("Notices")
      setPriority("normal")
      onClose()
    }
  }

  const handleCancel = () => {
    setTitle("")
    setContent("")
    setType("Notices")
    setPriority("normal")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Announcement Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-lg font-medium border-0 border-b-2 border-gray-200 rounded-none px-0 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "Important" | "Tasks" | "Assignments" | "Notices")}
              className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="Notices">Notices</option>
              <option value="Important">Important</option>
              <option value="Tasks">Tasks</option>
              <option value="Assignments">Assignments</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as "normal" | "important")}
              className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="normal">Normal</option>
              <option value="important">Important</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <textarea
            placeholder="Write Announcement Content Here!"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-64 p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
          />
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !content.trim()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ✓ Submit
          </button>
          <button
            onClick={handleCancel}
            className="border border-gray-300 text-gray-700 px-8 py-2 rounded-full bg-transparent hover:bg-gray-50 transition-colors"
          >
            ✗ Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

// Convert AnnouncementContent to Announcement format
const convertToAnnouncement = (content: AnnouncementContent): Announcement => {
  return {
    id: content.id,
    title: content.title,
    date: content.datePosted,
    author: content.author,
    type: content.type,
    priority: content.priority,
    read: content.read, // Add this
  }
}

const filterOptions: FilterOption[] = ["All", "Important", "Tasks", "Assignments", "Notices"]

// Create a separate component that uses useSearchParams
function AnnouncementsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All")
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // Load announcements from data
  const loadAnnouncements = () => {
    const allAnnouncements = getAllAnnouncements()
    const announcementList = allAnnouncements.map((content) => convertToAnnouncement(content))
    setAnnouncements(announcementList)
  }

  useEffect(() => {
    loadAnnouncements()
  }, [])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleFilterChange = (filter: FilterOption): void => {
    setActiveFilter(filter)
    setCurrentPage(1)
  }

  const handleAnnouncementClick = (announcement: Announcement): void => {
    router.push(`/teacher/class/announcements/${announcement.id}`)
  }

  const handleDeleteAnnouncement = (announcementId: string): void => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      const success = deleteAnnouncement(announcementId)
      if (success) {
        loadAnnouncements() // Reload the announcements list
      }
    }
  }

  const handleCreateAnnouncement = (
    title: string,
    content: string,
    type: "Important" | "Tasks" | "Assignments" | "Notices",
    priority: "normal" | "important",
  ) => {
    const newAnnouncementId = createAnnouncement(title, content, type, priority)
    loadAnnouncements() // Reload announcements to include the new one

    // Navigate to the new announcement
    router.push(`/teacher/class/announcements/${newAnnouncementId}`)
  }

  // Reset function for development/testing (commented out for production)
  const handleResetAnnouncements = () => {
    if (confirm("Are you sure you want to reset all announcements to default? This will delete all custom announcements.")) {
      resetAnnouncementsToDefault()
      loadAnnouncements()
    }
  }

  const handleMarkAllAsRead = () => {
    markAllAnnouncementsAsRead()
    loadAnnouncements() // Reload to reflect changes
  }

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.author.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Important" && announcement.priority === "important") ||
      (activeFilter !== "Important" && announcement.type === activeFilter)

    return matchesSearch && matchesFilter
  })

  const itemsPerPage = 7
  const totalPages = Math.ceil(filteredAnnouncements.length / itemsPerPage)
  const paginatedAnnouncements = filteredAnnouncements.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Announcements">
        <div className="flex gap-2">
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            <span>Mark all as Read</span>
            <EnvelopeIcon className="w-4 h-4" />
          </button>
          {/* Uncomment this button when you need to reset announcements to default
          <button
            onClick={() => {
              resetAnnouncementsToDefault()
              window.location.reload()
            }}
            className="border border-red-300 text-red-600 hover:bg-red-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            Reset
          </button> */}
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        {/* Search & Filters */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 focus:outline-none"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={
                  activeFilter === filter
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md transition-colors"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors"
                }
              >
                {filter}
              </button>
            ))}
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 px-4 py-2 rounded-md transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>

        {/* Announcements Table */}
        <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Announcement Title</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Delete</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Type</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Date</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Posted by</th>
              </tr>
            </thead>
            <tbody>
              {paginatedAnnouncements.length > 0 ? (
                paginatedAnnouncements.map((announcement) => (
                  <tr key={announcement.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <button
                        onClick={() => handleAnnouncementClick(announcement)}
                        className={`text-gray-800 hover:text-emerald-600 text-left flex items-center gap-2 ${
                          !announcement.read ? "font-bold" : "font-medium"
                        }`}
                      >
                        {announcement.title}
                        {announcement.priority === "important" && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                            <ExclamationTriangleIcon className="w-3 h-3" />
                            Important
                          </div>
                        )}
                      </button>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleDeleteAnnouncement(announcement.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {announcement.type}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{announcement.date}</td>
                    <td className="p-4 text-sm text-gray-600">{announcement.author}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-center">
                      <h3 className="text-xl font-semibold text-gray-700 mb-2">Create Your First Announcement!</h3>
                      <p className="text-gray-500 mb-6">Share important information with your students</p>
                      <button
                        onClick={() => setShowCreateModal(true)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-md transition-colors"
                      >
                        Create Announcement
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {paginatedAnnouncements.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-6">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="border border-gray-300 px-3 py-1 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>

            {totalPages > 0 &&
              Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={
                    currentPage === page
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-md transition-colors"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-1 rounded-md transition-colors"
                  }
                >
                  {page}
                </button>
              ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="border border-gray-300 px-3 py-1 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <CreateAnnouncementModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateAnnouncement}
      />
    </div>
  )
}

export default function AnnouncementsPageWrapper() {
  return (
    <Suspense fallback={<div>Loading announcements...</div>}>
      <AnnouncementsContent />
    </Suspense>
  )
}

