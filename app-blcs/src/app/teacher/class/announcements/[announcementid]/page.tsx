"use client"

import { useState, useEffect, type JSX } from "react"
import { ChevronLeftIcon, PencilIcon, TrashIcon, UserIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"

import {
  getAnnouncementContent,
  deleteAnnouncement,
  updateAnnouncement,
  markAnnouncementAsRead,
  type AnnouncementContent,
} from "../announcements-data"
import PageHeader from "@/components/teacher/page/page-header"

interface AnnouncementParams {
  announcementId: string
}

interface AnnouncementPageProps {
  params: Promise<AnnouncementParams>
}

export default function AnnouncementPage({ params }: AnnouncementPageProps): JSX.Element {
  const router = useRouter()
  const [announcementId, setAnnouncementId] = useState<string | null>(null)
  const [announcementContent, setAnnouncementContent] = useState<AnnouncementContent | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editContent, setEditContent] = useState("")
  const [editType, setEditType] = useState<"Important" | "Tasks" | "Assignments" | "Notices">("Notices")
  const [editPriority, setEditPriority] = useState<"normal" | "important">("normal")

  useEffect(() => {
    const loadParams = async () => {
      const resolvedParams = await params
      const { announcementId: id } = resolvedParams
      setAnnouncementId(id)

      const content = getAnnouncementContent(id)
      setAnnouncementContent(content)

      if (content) {
        setEditTitle(content.title)
        setEditContent(content.content.join("\n\n"))
        setEditType(content.type)
        setEditPriority(content.priority)

        // Mark as read when viewed
        if (!content.read) {
          markAnnouncementAsRead(id)
        }
      } else {
        console.warn(`Announcement with ID "${id}" not found. Redirecting to announcements list.`)
        router.replace("/teacher/class/announcements")
      }
    }

    loadParams()
  }, [params, router])

  const handleBackToAnnouncements = () => {
    router.push("/teacher/class/announcements")
  }

  const handleEditSave = () => {
    if (!announcementId) return

    const success = updateAnnouncement(announcementId, editTitle, editContent, editType, editPriority)
    if (success) {
      setIsEditing(false)
      // Force a page refresh to show updated content
      window.location.reload()
    }
  }

  const handleEditCancel = () => {
    if (announcementContent) {
      setEditTitle(announcementContent.title)
      setEditContent(announcementContent.content.join("\n\n"))
      setEditType(announcementContent.type)
      setEditPriority(announcementContent.priority)
    }
    setIsEditing(false)
  }

  const handleDeleteAnnouncement = () => {
    if (!announcementId) return

    if (confirm("Are you sure you want to delete this announcement? This action cannot be undone.")) {
      const success = deleteAnnouncement(announcementId)
      if (success) {
        router.push("/teacher/class/announcements")
      }
    }
  }

  if (!announcementId || !announcementContent) {
    return <div className="p-6 text-center text-gray-500">Loading announcement...</div>
  }

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title={isEditing ? "Edit Announcement" : announcementContent.title}>
        <button
          onClick={handleBackToAnnouncements}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Announcements
        </button>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        {isEditing ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={editType}
                  onChange={(e) => setEditType(e.target.value as "Important" | "Tasks" | "Assignments" | "Notices")}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value as "normal" | "important")}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="normal">Normal</option>
                  <option value="important">Important</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full h-64 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleEditSave}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Save Changes
              </button>
              <button
                onClick={handleEditCancel}
                className="border border-gray-300 text-gray-700 bg-transparent px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Post header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
                <UserIcon className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black">{announcementContent.author}</h3>
                <p className="text-gray-500 text-sm">Posted {announcementContent.datePosted}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {announcementContent.type}
                </span>
                {announcementContent.priority === "important" && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                    Important
                  </span>
                )}
              </div>
            </div>

            {/* Announcement content */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="text-gray-800 leading-relaxed space-y-4">
                {announcementContent.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsEditing(true)}
                className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
              >
                <PencilIcon className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDeleteAnnouncement}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
              >
                <TrashIcon className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

  )
}
