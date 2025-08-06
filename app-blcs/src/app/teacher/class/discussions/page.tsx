//Before use note that there will be a section you need to uncomment to get all data back fully reseted (For demonstration purposes only)
"use client"

import type React from "react"

import { useState, useEffect, Suspense, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  StarIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  PlusIcon,
} from "@heroicons/react/24/outline"
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid"

import {
  getAllDiscussions,
  createDiscussion,
  deleteDiscussion,
  formatTimestampToLocal,
  resetDiscussionsToDefault,
  markAllRepliesAsReadInDiscussion, 
  type DiscussionContent,
} from "./discussions-data"
import PageHeader from "@/components/teacher/page/page-header"

// Define Discussion interface (keep consistent)
interface Discussion {
  id: string
  name: string
  starred: boolean
  unreadCount: number
  totalCount: number
  dateOpened: string
  lastPost: string
}

// Create Discussion Modal Component
function CreateDiscussionModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (title: string, content: string) => void
}) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const handleSubmit = () => {
    if (title.trim() && content.trim()) {
      onSubmit(title, content)
      setTitle("")
      setContent("")
      onClose()
    }
  }

  const handleCancel = () => {
    setTitle("")
    setContent("")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Write Heading"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-lg font-medium border-0 border-b-2 border-gray-200 rounded-none px-0 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div className="mb-6">
          <textarea
            placeholder="Write Discussion Content Here!"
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

// Convert DiscussionContent to Discussion format
const convertToDiscussion = (content: DiscussionContent, starred = false): Discussion => {
  return {
    id: content.id,
    name: content.title,
    starred,
    unreadCount: content.unreadCount || 0,
    totalCount: content.totalReplies || 0,
    dateOpened: content.datePosted.replace("Posted ", "").replace(/(\d+) (\w+) (\d+):(\d+)/, "$1/$2/25 $3:$4"),
    lastPost: formatTimestampToLocal(content.lastPostTimestamp || content.initialMainPostTimestamp),
  }
}

// Create a separate component that uses useSearchParams
function DiscussionsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [discussions, setDiscussions] = useState<Discussion[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [starredDiscussions, setStarredDiscussions] = useState<Set<string>>(() => {
    // Initialize from localStorage if available
    if (typeof window !== 'undefined') {
      const storedStarred = localStorage.getItem('starredDiscussions');
      return storedStarred ? new Set(JSON.parse(storedStarred)) : new Set(["assignment1"]);
    }
    return new Set(["assignment1"]);
  });

  // Persist starred discussions to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('starredDiscussions', JSON.stringify(Array.from(starredDiscussions)));
    }
  }, [starredDiscussions]);

  // Load discussions from data
  const loadDiscussions = useCallback(() => {
    const allDiscussions = getAllDiscussions()
    const discussionList = allDiscussions.map((content) =>
      convertToDiscussion(content, starredDiscussions.has(content.id)),
    )
    setDiscussions(discussionList)
  }, [starredDiscussions]); // Dependency on starredDiscussions

  useEffect(() => {
    loadDiscussions()
  }, [loadDiscussions]) 

  useEffect(() => {
    const returnedDiscussionId = searchParams.get("returnedDiscussionId")
    const returnedUnread = searchParams.get("returnedUnread")
    const returnedTotal = searchParams.get("returnedTotal")
    const returnedLastPost = searchParams.get("returnedLastPost")

    if (returnedDiscussionId) {
      setDiscussions((prev) =>
        prev.map((d) => {
          if (d.id === returnedDiscussionId) {
            return {
              ...d,
              unreadCount: returnedUnread !== null ? Number.parseInt(returnedUnread, 10) : d.unreadCount,
              totalCount: returnedTotal !== null ? Number.parseInt(returnedTotal, 10) : d.totalCount,
              lastPost: returnedLastPost !== null ? formatTimestampToLocal(Number(returnedLastPost)) : d.lastPost,
            }
          }
          return d
        }),
      )
      // Clean up URL parameters after processing
      const newUrl = new URL(window.location.href)
      newUrl.searchParams.delete("returnedDiscussionId")
      newUrl.searchParams.delete("returnedUnread")
      newUrl.searchParams.delete("returnedTotal")
      newUrl.searchParams.delete("returnedLastPost")
      router.replace(newUrl.pathname + newUrl.search)
    }

  }, [searchParams, router])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value)
  }

  const allFilteredTopics = discussions.filter(
    (topic) =>
      topic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDiscussionClick = (discussion: Discussion): void => {
    router.push(`/teacher/class/discussions/${discussion.id}`)
  }

  const toggleStar = (discussionId: string): void => {
    setStarredDiscussions((prev) => {
      const newStarred = new Set(prev)
      if (newStarred.has(discussionId)) {
        newStarred.delete(discussionId)
      } else {
        newStarred.add(discussionId)
      }
      return newStarred
    })
  }

  const handleDeleteDiscussion = (discussionId: string): void => {
    if (confirm("Are you sure you want to delete this discussion?")) {
      const success = deleteDiscussion(discussionId)
      if (success) {
        loadDiscussions() // Reload the discussions list
      }
    }
  }

  const markAllAsRead = (): void => {
    // Iterate through all discussions and mark their replies as read in the data layer
    discussions.forEach(discussion => {
      markAllRepliesAsReadInDiscussion(discussion.id);
    });
    loadDiscussions(); // Reload to reflect changes from the data layer
  }

  const handleCreateDiscussion = (title: string, content: string) => {
    const newDiscussionId = createDiscussion(title, content)
    loadDiscussions() // Reload discussions to include the new one

    // Navigate to the new discussion
    router.push(`/teacher/class/discussions/${newDiscussionId}`)
  }

  // Reset function for development/testing
  const handleResetDiscussions = () => {
    if (confirm("Are you sure you want to reset all discussions to default? This will delete all custom discussions.")) {
      resetDiscussionsToDefault()
      loadDiscussions()
    }
  }

  const filteredDiscussions = allFilteredTopics.filter((d) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Read" && d.unreadCount === 0) ||
      (activeFilter === "Unread" && d.unreadCount > 0) ||
      (activeFilter === "Starred" && d.starred)
    return matchesFilter
  })

  const itemsPerPage = 7
  const totalPages = Math.ceil(filteredDiscussions.length / itemsPerPage)
  const paginatedDiscussions = filteredDiscussions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Discussions">
        <div className="flex gap-2">
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            <span>Mark all as Read</span>
            <EnvelopeIcon className="w-4 h-4" />
          </button>
          {/* <button
            onClick={handleResetDiscussions}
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
            {["All", "Read", "Unread", "Starred"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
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

        {/* Discussions Table */}
        <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Discussion Name</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Delete</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Starred</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Interactions</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Date Opened</th>
                <th className="text-left p-4 font-medium text-gray-700 border-b border-gray-200">Last Post</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDiscussions.length > 0 ? (
                paginatedDiscussions.map((discussion) => (
                  <tr key={discussion.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <button
                        onClick={() => handleDiscussionClick(discussion)}
                        className={`hover:text-emerald-600 text-left ${
                          discussion.unreadCount > 0 ? "text-gray-800 font-bold" : "text-gray-800 font-medium"
                        }`}
                      >
                        {discussion.name}
                      </button>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleDeleteDiscussion(discussion.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </td>
                    <td className="p-4">
                      <button onClick={() => toggleStar(discussion.id)}>
                        {discussion.starred ? (
                          <StarIconSolid className="w-5 h-5 text-yellow-400" />
                        ) : (
                          <StarIcon className="w-5 h-5 text-gray-300 hover:text-yellow-400" />
                        )}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium min-w-[24px] text-center">
                          {discussion.unreadCount}
                        </span>
                        <span className="bg-emerald-600 text-white px-2 py-1 rounded text-xs font-medium min-w-[24px] text-center">
                          {discussion.totalCount}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{discussion.dateOpened}</td>
                    <td className="p-4 text-sm text-gray-600">{discussion.lastPost}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-center">
                      <h3 className="text-xl font-semibold text-gray-700 mb-2">Start a Discussion!</h3>
                      <p className="text-gray-500 mb-6">Create your first discussion to engage with students</p>
                      <button
                        onClick={() => setShowCreateModal(true)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-md transition-colors"
                      >
                        Create Discussion
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {paginatedDiscussions.length > 0 && (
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

      <CreateDiscussionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateDiscussion}
      />
    </div>
  )
}

export default function DiscussionsPageWrapper() {
  return (
    <Suspense fallback={<div>Loading discussions...</div>}>
      <DiscussionsContent />
    </Suspense>
  )
}

