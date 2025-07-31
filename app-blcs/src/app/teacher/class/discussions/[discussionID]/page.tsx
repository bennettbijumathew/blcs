"use client"

import { useState, useEffect, type JSX, useCallback } from "react"
import {
  HandThumbUpIcon,
  EnvelopeIcon,
  ChevronLeftIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"
import RichTextEditor from "../rich-text-editor"

import {
  getDiscussionContent,
  deleteDiscussion,
  updateDiscussion,
  type Reply,
  countReplies,
  countUnreadReplies,
  type DiscussionContent,
  formatTimestampToLocal,
} from "../discussions-data"
import PageHeader from "@/components/teacher/page/header"

// Teacher info
const teacher = {
  name: "Kevin Knowles",
}

interface CommonDiscussionContentProps {
  discussionId: string
  title: string
  author: string
  datePosted: string
  mainContent: string[]
  initialReplies: Reply[]
  initialMainPostTimestamp: number
  onReturnToDiscussions: (unreadCount: number, totalCount: number, lastPostTime: number) => void
}

const CommonDiscussionContent = ({
  discussionId,
  title,
  author,
  datePosted,
  mainContent,
  initialReplies,
  initialMainPostTimestamp,
  onReturnToDiscussions,
}: CommonDiscussionContentProps): JSX.Element => {
  const router = useRouter()
  const [mainLiked, setMainLiked] = useState(false)
  const [mainLikeCount, setMainLikeCount] = useState(0)
  const [lastPostTime, setLastPostTime] = useState<number>(initialMainPostTimestamp)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(title)
  const [editContent, setEditContent] = useState(mainContent.join("\n\n"))

  // Helper to mark all replies as read recursively
  const markRepliesAsReadRecursive = useCallback((repliesList?: Reply[]): Reply[] => {
    if (!repliesList) return []
    return repliesList.map((reply) => ({
      ...reply,
      read: true,
      replies: markRepliesAsReadRecursive(reply.replies),
    }))
  }, [])

  const [replies, setReplies] = useState<Reply[]>(initialReplies)

  useEffect(() => {
    let updatedReplies = [...initialReplies]

    if (typeof window !== "undefined") {
      const globalMarkAllAsReadFlag = localStorage.getItem("globalMarkAllDiscussionsAsRead")
      if (globalMarkAllAsReadFlag === "true") {
        updatedReplies = markRepliesAsReadRecursive(initialReplies)
      }
    }

    setReplies(updatedReplies)
    setMainLiked(false)
    setMainLikeCount(0)
    setLastPostTime(initialMainPostTimestamp)
    setReplyingTo(null)
    setShowMainReplyEditor(false)
    setIsEditing(false)
    setEditTitle(title)
    setEditContent(mainContent.join("\n\n"))
  }, [initialReplies, discussionId, initialMainPostTimestamp, markRepliesAsReadRecursive, title, mainContent])

  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [showMainReplyEditor, setShowMainReplyEditor] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  const calculateCounts = useCallback(() => {
    const total = countReplies(replies)
    const unread = countUnreadReplies(replies)
    setTotalCount(total)
    setUnreadCount(unread)

    let currentLatestTimestamp = initialMainPostTimestamp
    const findLatestReplyTimestamp = (replyList: Reply[]) => {
      replyList.forEach((reply) => {
        if (reply.timestamp > currentLatestTimestamp) {
          currentLatestTimestamp = reply.timestamp
        }
        if (reply.replies && reply.replies.length > 0) {
          findLatestReplyTimestamp(reply.replies)
        }
      })
    }
    findLatestReplyTimestamp(replies)
    setLastPostTime(currentLatestTimestamp)
  }, [replies, initialMainPostTimestamp])

  useEffect(() => {
    calculateCounts()
  }, [calculateCounts])

  const markAllRepliesAsRead = useCallback(() => {
    setReplies((prev) => markRepliesAsReadRecursive(prev))
  }, [markRepliesAsReadRecursive])

  const handleBackToDiscussions = () => {
    onReturnToDiscussions(unreadCount, totalCount, lastPostTime)
  }

  const toggleMainLike = () => {
    setMainLiked((prev) => {
      const newLiked = !prev
      setMainLikeCount(newLiked ? 1 : 0)
      return newLiked
    })
  }

  const handleEditSave = () => {
    const success = updateDiscussion(discussionId, editTitle, editContent)
    if (success) {
      setIsEditing(false)
      // Force a page refresh to show updated content
      window.location.reload()
    }
  }

  const handleEditCancel = () => {
    setEditTitle(title)
    setEditContent(mainContent.join("\n\n"))
    setIsEditing(false)
  }

  const handleDeletePost = () => {
    if (confirm("Are you sure you want to delete this discussion? This action cannot be undone.")) {
      const success = deleteDiscussion(discussionId)
      if (success) {
        // Navigate back to discussions list
        router.push("/teacher/class/discussions")
      }
    }
  }

  const handleSendReply = (content: string, parentId?: string) => {
    const now = Date.now()
    const newReply: Reply = {
      id: now.toString(),
      author: teacher.name,
      content,
      date: formatTimestampToLocal(now),
      timestamp: now,
      liked: false,
      likeCount: 0,
      read: true,
      parentId,
    }

    if (parentId) {
      setReplies((prev) => addReplyToParent(prev, parentId, newReply))
    } else {
      setReplies((prev) => [...prev, newReply])
    }

    setReplyingTo(null)
    setShowMainReplyEditor(false)
  }

  const addReplyToParent = (repliesList: Reply[], parentId: string, newReply: Reply): Reply[] => {
    return repliesList.map((reply) => {
      if (reply.id === parentId) {
        const existingReplies = reply.replies || []
        return {
          ...reply,
          replies: [...existingReplies, newReply],
        }
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: addReplyToParent(reply.replies, parentId, newReply),
        }
      }
      return reply
    })
  }

  const toggleLike = (replyId: string) => {
    setReplies((prev) => toggleReplyLike(prev, replyId))
  }

  const toggleReplyLike = (repliesList: Reply[], replyId: string): Reply[] => {
    return repliesList.map((reply) => {
      if (reply.id === replyId) {
        const newLiked = !reply.liked
        return {
          ...reply,
          liked: newLiked,
          likeCount: reply.likeCount + (newLiked ? 1 : -1),
        }
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: toggleReplyLike(reply.replies, replyId),
        }
      }
      return reply
    })
  }

  const markReplyAsRead = (replyId: string) => {
    setReplies((prev) => markReplyInList(prev, replyId))
  }

  const markReplyInList = (repliesList: Reply[], replyId: string): Reply[] => {
    return repliesList.map((reply) => {
      if (reply.id === replyId) {
        return { ...reply, read: true }
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: markReplyInList(reply.replies, replyId),
        }
      }
      return reply
    })
  }

  const deleteReply = (replyId: string) => {
    if (confirm("Are you sure you want to delete this reply?")) {
      setReplies((prev) => removeReplyFromList(prev, replyId))
    }
  }

  const removeReplyFromList = (repliesList: Reply[], replyId: string): Reply[] => {
    return repliesList.filter((reply) => {
      if (reply.id === replyId) {
        return false
      }
      if (reply.replies && reply.replies.length > 0) {
        reply.replies = removeReplyFromList(reply.replies, replyId)
      }
      return true
    })
  }

  const renderReplies = (repliesList: Reply[], level = 0) => {
    return repliesList.map((reply) => {
      return (
        <div
          key={reply.id}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-4"
          style={{ marginLeft: level * 20 }}
        >
          {/* Reply Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="w-8 h-8 mr-3 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-sm font-semibold">
                {reply.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-800">{reply.author}</h4>
                <p className="text-xs text-gray-500">{reply.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-sm text-gray-600">
                {reply.likeCount > 0 ? `${reply.likeCount} Unread, ${reply.likeCount} Replies` : "3 Unread, 3 Replies"}
              </span>
              <button
                onClick={() => markAllRepliesAsRead()}
                className="text-gray-500 hover:text-gray-700 ml-2 p-1 rounded transition-colors"
              >
                <EnvelopeIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <p className={`mb-3 text-gray-700 ${reply.read ? "font-normal" : "font-semibold"}`}>{reply.content}</p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={() => setReplyingTo(reply.id)}
              className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1 rounded transition-colors"
            >
              Reply
            </button>
            <button
              onClick={() => toggleLike(reply.id)}
              className={`px-3 py-1 rounded transition-colors flex items-center gap-1 ${reply.liked ? "text-blue-600 hover:text-blue-700" : "text-gray-600 hover:text-blue-600"}`}
            >
              <HandThumbUpIcon className="w-4 h-4" />
              Like
            </button>
            {!reply.read && (
              <button
                onClick={() => markReplyAsRead(reply.id)}
                className="text-gray-600 hover:text-gray-700 px-3 py-1 rounded transition-colors flex items-center gap-1"
              >
                <EnvelopeIcon className="w-4 h-4" />
                Mark as Read
              </button>
            )}
            <button
              onClick={() => deleteReply(reply.id)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
            >
              <XMarkIcon className="w-4 h-4" />
              Delete Reply
            </button>
          </div>

          {/* Reply Editor */}
          {replyingTo === reply.id && (
            <div className="mt-4">
              <RichTextEditor
                onSend={(content) => handleSendReply(content, reply.id)}
                onCancel={() => setReplyingTo(null)}
                placeholder={`Replying to ${reply.author}...`}
              />
            </div>
          )}

          {/* Nested replies */}
          {reply.replies && reply.replies.length > 0 && renderReplies(reply.replies, level + 1)}
        </div>
      )
    })
  }

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title={isEditing ? "Edit Discussion" : title}>
        <button
          onClick={handleBackToDiscussions}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Discussions
        </button>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        {/* Header with reply counts */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-yellow-500">★</span>
            <span className="text-sm text-gray-600">
              {unreadCount} Unread, {totalCount} Replies
            </span>
          </div>
          <button
            onClick={markAllRepliesAsRead}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            <span>Mark all as Read</span>
            <EnvelopeIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Main Post */}
        <div className="border border-gray-200 rounded-lg p-6 mb-6 bg-gray-50">
          {/* Author and date */}
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 mr-3 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 font-semibold">
              {author.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{author}</h3>
              <p className="text-sm text-gray-500">{datePosted}</p>
            </div>
          </div>

          {/* Content */}
          {isEditing ? (
            <div className="space-y-4">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full h-32 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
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
            <>
              <div className="text-gray-700 mb-4 leading-relaxed">
                {mainContent.map((paragraph, index) => (
                  <p key={paragraph || index} className={index > 0 ? "mt-3" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </>
          )}

          {/* Action buttons */}
          {!isEditing && (
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setReplyingTo(null)
                  setShowMainReplyEditor(!showMainReplyEditor)
                }}
                className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1 rounded transition-colors"
              >
                Reply
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
              >
                <PencilIcon className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDeletePost}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
              >
                <TrashIcon className="w-4 h-4" />
                Delete
              </button>
            </div>
          )}

          {/* Reply editor */}
          {showMainReplyEditor && !isEditing && (
            <div className="mt-4">
              <RichTextEditor
                onSend={(content) => handleSendReply(content, undefined)}
                onCancel={() => setShowMainReplyEditor(false)}
                placeholder="Enter your reply..."
              />
            </div>
          )}
        </div>

        {/* Render nested replies */}
        {renderReplies(replies)}
      </div>
    </div>
  )
}

interface DiscussionParams {
  discussionId: string
}

interface DiscussionTopicPageProps {
  params: Promise<DiscussionParams>
}

export default function DiscussionTopicPage({ params }: DiscussionTopicPageProps): JSX.Element {
  const router = useRouter()
  const [discussionId, setDiscussionId] = useState<string | null>(null)
  const [discussionContent, setDiscussionContent] = useState<DiscussionContent | null>(null)

  useEffect(() => {
    const loadParams = async () => {
      const resolvedParams = await params
      const { discussionId: id } = resolvedParams
      setDiscussionId(id)

      const content = getDiscussionContent(id)
      setDiscussionContent(content)

      if (!content) {
        console.warn(`Discussion with ID "${id}" not found. Redirecting to discussions list.`)
        router.replace("/teacher/class/discussions")
      }
    }

    loadParams()
  }, [params, router])

  const handleReturnToMainDiscussions = (unreadCount: number, totalCount: number, lastPostTime: number) => {
    if (!discussionId) return

    const queryParams = new URLSearchParams()
    queryParams.set("returnedDiscussionId", discussionId)
    queryParams.set("returnedUnread", unreadCount.toString())
    queryParams.set("returnedTotal", totalCount.toString())
    queryParams.set("returnedLastPost", lastPostTime.toString())

    router.push(`/teacher/class/discussions?${queryParams.toString()}`)
  }

  if (!discussionId || !discussionContent) {
    return <div className="p-6 text-center text-gray-500">Loading discussion...</div>
  }

  return (
    <CommonDiscussionContent
      discussionId={discussionId}
      title={discussionContent.title}
      author={discussionContent.author}
      datePosted={discussionContent.datePosted}
      mainContent={discussionContent.mainContent}
      initialReplies={discussionContent.initialReplies}
      initialMainPostTimestamp={discussionContent.initialMainPostTimestamp}
      onReturnToDiscussions={handleReturnToMainDiscussions}
    />
  )
}

