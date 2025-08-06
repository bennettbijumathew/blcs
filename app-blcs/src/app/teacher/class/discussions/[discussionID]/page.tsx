"use client"

import type React from "react"
import { useState, useEffect, type JSX, useCallback } from "react"
import {
 HandThumbUpIcon,
 ChevronLeftIcon,
 PencilIcon,
 TrashIcon,
 XMarkIcon,
 UserIcon,
} from "@heroicons/react/24/outline"
import { HandThumbUpIcon as HandThumbUpIconSolid } from "@heroicons/react/24/solid"
import { useRouter, useParams } from "next/navigation"
import RichTextEditor from "../rich-text-editor"
import PageHeader from "@/components/teacher/page/page-header"

import {
 getDiscussionContent,
 deleteDiscussion,
 updateDiscussion,
 addReplyToDiscussion,
 updateReplyLikeStatus,
 markReplyAsRead as markReplyAsReadInLib,
 deleteReplyFromDiscussion,
 type Reply,
 countReplies,
 countUnreadReplies,
 type DiscussionContent,
 formatTimestampToLocal,
} from "../discussions-data"

// Teacher info
const teacher = {
 name: "Kevin Knowles",
}

// --- Reply Component (Combined and Enhanced) ---
interface ReplyProps {
 reply: Reply
 onLike: (replyId: string) => void
 onMarkAsRead: (replyId: string) => void
 onDelete: (replyId: string) => void
 onStartReply: (replyId: string) => void
 isReplying: boolean
 onSendReply: (content: string, parentId: string) => void
 onCancelReply: () => void
 depth?: number
}

function ReplyComponent({
 reply,
 onLike,
 onMarkAsRead,
 onDelete,
 onStartReply,
 isReplying,
 onSendReply,
 onCancelReply,
 depth = 0,
}: ReplyProps): JSX.Element {
 const marginLeft = depth * 40

 return (
  <div
   className={`bg-gray-50 rounded-lg p-4 mb-4 border-l-2 border-gray-200`}
   style={{ marginLeft: `${marginLeft}px` }}
  >
   <div className="flex justify-between items-start mb-2">
    <div className="flex items-center gap-2">
     <span className={`font-medium ${!reply.read ? "font-bold" : "font-normal"}`}>{reply.author}</span>
    </div>
    <span className="text-sm text-gray-500">{reply.date}</span>
   </div>

   <p className={`text-gray-700 mb-3 ${!reply.read ? "font-bold" : "font-normal"}`}>{reply.content}</p>

   <div className="flex items-center gap-4 text-sm">
    <button
     onClick={() => onLike(reply.id)}
     className={`flex items-center gap-1 px-3 py-1 rounded-md transition-colors ${
      reply.liked
       ? "bg-blue-100 text-blue-600 hover:bg-blue-200"
       : "text-gray-600 hover:bg-gray-100"
     }`}
    >
     {reply.liked ? (
      <HandThumbUpIconSolid className="w-4 h-4" />
     ) : (
      <HandThumbUpIcon className="w-4 h-4" />
     )}
     <span>Like</span>
     {reply.likeCount > 0 && <span>({reply.likeCount})</span>}
    </button>
    <button
     onClick={() => onStartReply(reply.id)}
     className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1 rounded transition-colors"
    >
     Reply
    </button>
    {!reply.read && (
     <button
      onClick={() => onMarkAsRead(reply.id)}
      className="text-gray-600 hover:text-gray-700 px-3 py-1 rounded transition-colors"
     >
      Mark as Read
     </button>
    )}
    <button
     onClick={() => onDelete(reply.id)}
     className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors"
    >
     <XMarkIcon className="w-4 h-4 inline" /> Delete
    </button>
   </div>

   {isReplying && (
    <div className="mt-4">
     <RichTextEditor
      onSend={(content) => onSendReply(content, reply.id)}
      onCancel={onCancelReply}
      placeholder={`Replying to ${reply.author}...`}
     />
    </div>
   )}

   {reply.replies && reply.replies.length > 0 && (
    <div className="mt-4">
     {reply.replies.map((nestedReply) => (
      <ReplyComponent
       key={nestedReply.id}
       reply={nestedReply}
       onLike={onLike}
       onMarkAsRead={onMarkAsRead}
       onDelete={onDelete}
       onStartReply={onStartReply}
       isReplying={isReplying && nestedReply.id === reply.id}
       onSendReply={onSendReply}
       onCancelReply={onCancelReply}
       depth={depth + 1}
      />
     ))}
    </div>
   )}
  </div>
 )
}

// --- Main Discussion Page Component ---
export default function DiscussionTopicPage(): JSX.Element {
 const router = useRouter()
 const params = useParams()
 const discussionId = params.discussionId as string
 const [discussionContent, setDiscussionContent] = useState<DiscussionContent | null>(null)
 const [mainLiked, setMainLiked] = useState(false)
 const [mainLikeCount, setMainLikeCount] = useState(0)
 const [lastPostTime, setLastPostTime] = useState<number | null>(null)
 const [isEditing, setIsEditing] = useState(false)
 const [editTitle, setEditTitle] = useState("")
 const [editContent, setEditContent] = useState("")
 const [replies, setReplies] = useState<Reply[]>([])
 const [replyingTo, setReplyingTo] = useState<string | null>(null)
 const [unreadCount, setUnreadCount] = useState(0)
 const [totalCount, setTotalCount] = useState(0)

 // Function to refresh discussion content from the data layer
 const refreshDiscussionContent = useCallback(() => {
  const content = getDiscussionContent(discussionId)
  if (!content) {
   console.warn(`Discussion with ID "${discussionId}" not found. Redirecting...`)
   router.replace("/teacher/class/discussions")
   return null
  }
  return content
 }, [discussionId, router])

 // --- Data Loading and State Initialization ---
 useEffect(() => {
  const content = refreshDiscussionContent()
  if (content) {
   setDiscussionContent(content)
   setEditTitle(content.title)
   setEditContent(content.mainContent.join("\n\n"))
   setMainLikeCount(content.initialMainPostLikeCount ?? 0)
   setReplies(content.initialReplies || [])

   let currentLatestTimestamp = content.initialMainPostTimestamp
   const findLatestReplyTimestamp = (replyList: Reply[] = []) => {
    replyList.forEach((reply) => {
     if (reply.timestamp > currentLatestTimestamp) {
      currentLatestTimestamp = reply.timestamp
     }
     if (reply.replies && reply.replies.length > 0) {
      findLatestReplyTimestamp(reply.replies)
     }
    })
   }
   findLatestReplyTimestamp(content.initialReplies || [])
   setLastPostTime(currentLatestTimestamp)
  }
 }, [discussionId, refreshDiscussionContent])

 // Recalculate counts whenever replies change
 useEffect(() => {
  if (discussionContent) {
   setTotalCount(countReplies(replies))
   setUnreadCount(countUnreadReplies(replies))
  }
 }, [replies, discussionContent])

 // --- Action Handlers (Consolidated) ---
 const handleBackToDiscussions = useCallback(() => {
  if (!discussionId || lastPostTime === null) return
  const queryParams = new URLSearchParams({
   returnedDiscussionId: discussionId,
   returnedUnread: unreadCount.toString(),
   returnedTotal: totalCount.toString(),
   returnedLastPost: lastPostTime.toString(),
  })
  router.push(`/teacher/class/discussions?${queryParams.toString()}`)
 }, [discussionId, lastPostTime, unreadCount, totalCount, router])

 const toggleMainLike = useCallback(() => {
  setMainLiked((prev) => !prev)
  setMainLikeCount((prev) => (mainLiked ? prev - 1 : prev + 1))
 }, [mainLiked])

 const handleEditSave = useCallback(() => {
  if (!discussionId) return
  const success = updateDiscussion(discussionId, editTitle, editContent)
  if (success) {
   setIsEditing(false)
   const updatedContent = refreshDiscussionContent()
   if (updatedContent) setDiscussionContent(updatedContent)
  }
 }, [discussionId, editTitle, editContent, refreshDiscussionContent])

 const handleEditCancel = useCallback(() => {
  if (discussionContent) {
   setEditTitle(discussionContent.title)
   setEditContent(discussionContent.mainContent.join("\n\n"))
  }
  setIsEditing(false)
 }, [discussionContent])

 const handleDeletePost = useCallback(() => {
  if (!discussionId) return
  if (confirm("Are you sure you want to delete this discussion?")) {
   const success = deleteDiscussion(discussionId)
   if (success) router.push("/teacher/class/discussions")
  }
 }, [discussionId, router])

 const handleSendReply = useCallback((content: string, parentId?: string) => {
  const now = Date.now()
  const newReply: Reply = {
   id: `reply-${now}`,
   author: teacher.name,
   content,
   date: formatTimestampToLocal(now),
   timestamp: now,
   liked: false,
   likeCount: 0,
   read: true,
   parentId,
  }

  const success = addReplyToDiscussion(discussionId, newReply, parentId);
  if (success) {
   const updatedContent = refreshDiscussionContent();
   if (updatedContent) {
    setDiscussionContent(updatedContent);
    setReplies(updatedContent.initialReplies || []);
   }
  }
  setReplyingTo(null)
 }, [discussionId, refreshDiscussionContent])

 const toggleLike = useCallback((replyId: string) => {
  const replyToUpdate = replies.find(r => r.id === replyId) || replies.flatMap(r => r.replies || []).find(r => r.id === replyId);
  if (replyToUpdate) {
   const success = updateReplyLikeStatus(discussionId, replyId, !replyToUpdate.liked);
   if (success) {
    const updatedContent = refreshDiscussionContent();
    if (updatedContent) {
     setDiscussionContent(updatedContent);
     setReplies(updatedContent.initialReplies || []);
    }
   }
  }
 }, [discussionId, replies, refreshDiscussionContent])

 const markReplyAsRead = useCallback((replyId: string) => {
  const success = markReplyAsReadInLib(discussionId, replyId);
  if (success) {
   const updatedContent = refreshDiscussionContent();
   if (updatedContent) {
    setDiscussionContent(updatedContent);
    setReplies(updatedContent.initialReplies || []);
   }
  }
 }, [discussionId, refreshDiscussionContent])

 const deleteReply = useCallback((replyId: string) => {
  if (confirm("Are you sure you want to delete this reply?")) {
   const success = deleteReplyFromDiscussion(discussionId, replyId);
   if (success) {
    const updatedContent = refreshDiscussionContent();
    if (updatedContent) {
     setDiscussionContent(updatedContent);
     setReplies(updatedContent.initialReplies || []);
    }
   }
  }
 }, [discussionId, refreshDiscussionContent])

 // Render replies recursively
 const renderReplies = useCallback((repliesList: Reply[], level = 0) => {
  return repliesList.map((reply) => (
   <ReplyComponent
    key={reply.id}
    reply={reply}
    onLike={toggleLike}
    onMarkAsRead={markReplyAsRead}
    onDelete={deleteReply}
    onStartReply={setReplyingTo}
    isReplying={replyingTo === reply.id}
    onSendReply={handleSendReply}
    onCancelReply={() => setReplyingTo(null)}
    depth={level}
   />
  ))
 }, [toggleLike, markReplyAsRead, deleteReply, setReplyingTo, replyingTo, handleSendReply])

 if (!discussionContent) {
  return <div className="p-6 text-center text-gray-500">Loading discussion...</div>
 }

 return (
  <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
   <PageHeader title={isEditing ? "Edit Discussion" : discussionContent.title}>
    <button
     onClick={handleBackToDiscussions}
     className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
    >
     <ChevronLeftIcon className="w-4 h-4" />
     Back to Discussions
    </button>
   </PageHeader>

   <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
    {/* Discussion Stats */}
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
     <div className="flex items-center gap-4 text-sm text-gray-600">
      <span className="flex items-center gap-2">
       <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
        {unreadCount}
       </span>
       Unread
      </span>
      <span className="flex items-center gap-2">
       <span className="bg-emerald-600 text-white px-2 py-1 rounded text-xs font-medium">
        {totalCount}
       </span>
       Replies
      </span>
     </div>
    </div>

    {/* Main Discussion Content */}
    <div className="mb-8">
     {isEditing ? (
      <div className="space-y-4">
       <input
        type="text"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        className="w-full text-2xl font-bold border-0 border-b-2 border-gray-200 rounded-none px-0 focus:border-emerald-600 focus:outline-none"
        placeholder="Discussion title..."
       />
       <textarea
        value={editContent}
        onChange={(e) => setEditContent(e.target.value)}
        className="w-full h-64 p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
        placeholder="Discussion content..."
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
         className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-md transition-colors"
        >
         Cancel
        </button>
       </div>
      </div>
     ) : (
      <div>
       <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
         <UserIcon className="w-6 h-6 text-gray-600" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-black">{discussionContent.author}</h3>
         <p className="text-gray-500 text-sm">{discussionContent.datePosted}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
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
       </div>

       <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6">
        <div className="text-gray-800 leading-relaxed space-y-4">
         {discussionContent.mainContent.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
         ))}
        </div>
       </div>

       <div className="flex items-center gap-4 mb-8">
        <button
         onClick={toggleMainLike}
         className={`flex items-center gap-1 px-3 py-1 rounded-md transition-colors ${
          mainLiked
           ? "bg-blue-100 text-blue-600 hover:bg-blue-200"
           : "text-gray-600 hover:bg-gray-100"
         }`}
        >
         {mainLiked ? (
          <HandThumbUpIconSolid className="w-4 h-4" />
         ) : (
          <HandThumbUpIcon className="w-4 h-4" />
         )}
         <span>Like</span>
         {mainLikeCount > 0 && <span>({mainLikeCount})</span>}
        </button>
       </div>
      </div>
     )}
    </div>

    {/* Replies Section */}
    <div className="border-t border-gray-200 pt-6">
     <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-semibold">Replies</h2>
      <button
       onClick={() => setReplyingTo(replyingTo ? null : "main")}
       className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md transition-colors"
      >
       {replyingTo === "main" ? "Cancel Reply" : "Add Reply"}
      </button>
     </div>
     {replyingTo === "main" && (
      <div className="mb-6">
       <RichTextEditor
        onSend={(content) => handleSendReply(content)}
        onCancel={() => setReplyingTo(null)}
        placeholder="Write your reply here..."
       />
      </div>
     )}
     {replies.length > 0 ? (
      <div className="space-y-4">
       {renderReplies(replies)}
      </div>
     ) : (
      <p className="text-gray-500 text-center py-8">No replies yet. Be the first to reply!</p>
     )}
    </div>
   </div>
  </div>
 )
}


