// ./src/app/student/classes/discussions/[discussionId]/page.tsx
'use client'

import { useState, useEffect, JSX, useCallback, use } from "react"
import { HandThumbUpIcon, ChatBubbleLeftIcon, EnvelopeIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"
import RichTextEditor from "../rich-text-editor" // Assuming this path is correct

// IMPORTANT: Only import what's directly used in this file
import {
  getDiscussionContent,
  Reply,
  countReplies,
  countUnreadReplies,
  DiscussionContent // Assuming DiscussionContent is exported from discussions-data.ts
} from "../discussions-data"; // Corrected path to go up one level and then into discussion-data.ts

// Student info (kept local as it's specific to the current user's replies)
const student = {
  name: 'Cameron Wolley'
}

// ===============================================================================
// Common Discussion Content Component (Wrapper for dynamic content)
// ===============================================================================

interface CommonDiscussionContentProps {
  discussionId: string;
  title: string;
  author: string;
  datePosted: string;
  mainContent: string[];
  initialReplies: Reply[];
  initialMainPostTimestamp: number;
  onReturnToDiscussions: (unreadCount: number, totalCount: number, lastPostTime: number) => void;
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
  const [mainLiked, setMainLiked] = useState(false);
  const [mainLikeCount, setMainLikeCount] = useState(0);

  const [lastPostTime, setLastPostTime] = useState<number>(initialMainPostTimestamp);

  // Helper to mark all replies as read recursively
  const markRepliesAsReadRecursive = useCallback((repliesList?: Reply[]): Reply[] => {
    if (!repliesList) return [];
    return repliesList.map(reply => ({
      ...reply,
      read: true,
      replies: markRepliesAsReadRecursive(reply.replies)
    }));
  }, []);

  // Use this state to store the replies, which can be modified
  const [replies, setReplies] = useState<Reply[]>(initialReplies);


  useEffect(() => {
    let updatedReplies = [...initialReplies];

    if (typeof window !== 'undefined') {
      const globalMarkAllAsReadFlag = localStorage.getItem('globalMarkAllDiscussionsAsRead');
      if (globalMarkAllAsReadFlag === 'true') {
        updatedReplies = markRepliesAsReadRecursive(initialReplies);
      }
    }

    setReplies(updatedReplies);
    setMainLiked(false);
    setMainLikeCount(0);
    setLastPostTime(initialMainPostTimestamp);
    setReplyingTo(null);
    setShowMainReplyEditor(false);
  }, [initialReplies, discussionId, initialMainPostTimestamp, markRepliesAsReadRecursive]);


  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showMainReplyEditor, setShowMainReplyEditor] = useState(false);

  const [unreadCount, setUnreadCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const calculateCounts = useCallback(() => {
    const total = countReplies(replies);
    const unread = countUnreadReplies(replies);
    setTotalCount(total);
    setUnreadCount(unread);

    let currentLatestTimestamp = initialMainPostTimestamp;
    const findLatestReplyTimestamp = (replyList: Reply[]) => {
      replyList.forEach(reply => {
        if (reply.timestamp > currentLatestTimestamp) {
          currentLatestTimestamp = reply.timestamp;
        }
        if (reply.replies && reply.replies.length > 0) {
          findLatestReplyTimestamp(reply.replies);
        }
      });
    };
    findLatestReplyTimestamp(replies);
    setLastPostTime(currentLatestTimestamp);
  }, [replies, initialMainPostTimestamp]);

  useEffect(() => {
    calculateCounts();
  }, [calculateCounts]);

  const markAllRepliesAsRead = useCallback(() => {
    setReplies(prev => markRepliesAsReadRecursive(prev));
  }, [markRepliesAsReadRecursive]);

  useEffect(() => {
    if (discussionId === "week4" && typeof window !== 'undefined') {
      const markAsReadFlag = localStorage.getItem('markWeek4AsReadOnLoad');
      if (markAsReadFlag === 'true') {
        markAllRepliesAsRead();
        localStorage.removeItem('markWeek4AsReadOnLoad');
      }
    }
  }, [discussionId, markAllRepliesAsRead]);


  const handleBackToDiscussions = () => {
    onReturnToDiscussions(unreadCount, totalCount, lastPostTime);
  };

  const toggleMainLike = () => {
    setMainLiked(prev => {
      const newLiked = !prev;
      setMainLikeCount(newLiked ? 1 : (prev ? 0 : 0)); // Corrected logic: if was liked, now unliked (0), if not liked, now liked (1)
      return newLiked;
    });
  };

  const handleSendReply = (content: string, parentId?: string) => {
    const now = Date.now();
    const newReply: Reply = {
      id: now.toString(),
      author: student.name,
      content,
      // Using direct date formatting as 'formatTimestampToLocal' was removed from imports
      date: `Posted ${new Date(now).toLocaleDateString()} ${new Date(now).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false })}`,
      timestamp: now,
      liked: false,
      likeCount: 0,
      read: true,
      parentId,
    };

    if (parentId) {
      setReplies(prev => addReplyToParent(prev, parentId, newReply));
    } else {
      setReplies(prev => [...prev, newReply]);
    }

    setReplyingTo(null);
    setShowMainReplyEditor(false);
  };

  const addReplyToParent = (repliesList: Reply[], parentId: string, newReply: Reply): Reply[] => {
    return repliesList.map(reply => {
      if (reply.id === parentId) {
        const existingReplies = reply.replies || [];
        return {
          ...reply,
          replies: [...existingReplies, newReply],
        };
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: addReplyToParent(reply.replies, parentId, newReply),
        };
      }
      return reply;
    });
  };

  const toggleLike = (replyId: string) => {
    setReplies(prev => toggleReplyLike(prev, replyId));
  };

  const toggleReplyLike = (repliesList: Reply[], replyId: string): Reply[] => {
    return repliesList.map(reply => {
      if (reply.id === replyId) {
        const newLiked = !reply.liked;
        return {
          ...reply,
          liked: newLiked,
          likeCount: reply.likeCount + (newLiked ? 1 : -1),
        };
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: toggleReplyLike(reply.replies, replyId),
        };
      }
      return reply;
    });
  };


  const markReplyAsRead = (replyId: string) => {
    setReplies(prev => markReplyInList(prev, replyId));
  };

  const markReplyInList = (repliesList: Reply[], replyId: string): Reply[] => {
    return repliesList.map(reply => {
      if (reply.id === replyId) {
        return { ...reply, read: true };
      } else if (reply.replies && reply.replies.length > 0) {
        return {
          ...reply,
          replies: markReplyInList(reply.replies, replyId),
        };
      }
      return reply;
    });
  };

  const renderReplies = (repliesList: Reply[], level: number = 0) => {
    return repliesList.map(reply => {
      return (
        <div key={reply.id} className="bg-white border rounded-lg p-4 mb-3" style={{ marginLeft: level * 20 }}>
          {/* Reply Header */}
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-2">
              <span className="text-xs font-medium">{reply.author.charAt(0)}</span>
            </div>
            <div>
              <h4 className="font-semibold text-sm">{reply.author}</h4>
              <p className="text-xs text-gray-600">{reply.date}</p>
            </div>
          </div>
          {/* Content */}
          <p className={`mb-2 ${reply.read ? "font-normal" : "font-semibold"}`}>{reply.content}</p>
          {/* Buttons */}
          <div className="flex items-center space-x-3 text-sm mb-2">
            <button
              onClick={() => setReplyingTo(reply.id)}
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
            >
              <ChatBubbleLeftIcon className="w-4 h-4" />
              <span>Reply</span>
            </button>
            <button
              onClick={() => toggleLike(reply.id)}
              className={`flex items-center space-x-1 ${reply.liked ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`}
            >
              <HandThumbUpIcon className="w-4 h-4" />
              <span>Like {reply.likeCount > 0 && `(${reply.likeCount})`}</span>
            </button>
            {!reply.read && (
              <button
                onClick={() => {
                  markReplyAsRead(reply.id)
                }}
                className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
              >
                <EnvelopeIcon className="w-4 h-4" />
                <span>Mark as Read</span>
              </button>
            )}
          </div>
          {/* Nested replies */}
          {replyingTo === reply.id && (
            <div className="mt-4">
              <RichTextEditor
                onSend={(content) => handleSendReply(content, reply.id)}
                onCancel={() => setReplyingTo(null)}
                placeholder={`Replying to ${reply.author}...`}
              />
            </div>
          )}
          {reply.replies && reply.replies.length > 0 && renderReplies(reply.replies, level + 1)}
        </div>
      );
    });
  };

  return (
    <div className="px-6 py-6 max-w-6xl mx-auto">
      {/* Header with reply counts */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={handleBackToDiscussions} className="text-blue-600 hover:text-blue-800 font-medium">
          ← Back to Discussions
        </button>
        <div className="flex items-center space-x-2">
          <button
            onClick={markAllRepliesAsRead}
            className="bg-gray-100 px-3 py-1 rounded text-sm flex items-center space-x-1 hover:bg-gray-200"
          >
            <EnvelopeIcon className="w-4 h-4" />
            <span>
              {unreadCount} Unread, {totalCount} Replies
            </span>
          </button>
        </div>
      </div>

      {/* Main Post */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        {/* author and date */}
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
            <span className="text-sm font-medium">{author.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-semibold">{author}</h3>
            <p className="text-sm text-gray-600">{datePosted}</p>
          </div>
        </div>
        {/* content */}
        <h1 className="text-xl font-bold mb-4">{title}</h1>
        <div className="text-gray-700 mb-4">
          {mainContent.map((paragraph, index) => (
            <p key={index} className={index > 0 ? "mt-2" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
        {/* Action buttons */}
        <div className="flex items-center space-x-4 pt-4 border-t">
          <button
            onClick={() => {
              setReplyingTo(null)
              setShowMainReplyEditor(!showMainReplyEditor)
            }}
            className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
          >
            <ChatBubbleLeftIcon className="w-4 h-4" />
            <span>Reply</span>
          </button>
          {/* Like Button */}
          <button
            onClick={toggleMainLike}
            className={`flex items-center space-x-1 ${mainLiked ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`}
          >
            <HandThumbUpIcon className="w-4 h-4" />
            <span>Like {mainLikeCount > 0 && `(${mainLikeCount})`}</span>
          </button>
        </div>
        {/* reply editor */}
        {showMainReplyEditor && (
          <div className="mb-4">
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
  );
};


// ===============================================================================
// Main Dynamic Page Component
// ===============================================================================

// Define the shape of the parameters object *after* the Promise resolves
interface DiscussionParams {
  discussionId: string;
}

// --- CRITICAL FIX for PageProps and ESLint 'no-explicit-any' conflict ---
// To satisfy Next.js's PageProps constraint for client components in the App Router,
// 'params' often needs to be typed broadly. Using 'unknown' is a type-safe alternative to 'any'.
// This line might still trigger ESLint's no-explicit-any rule depending on config.
// However, the previous 'eslint-disable-next-line' directive on line 384 means
// that this specific rule will be ignored for the next line, allowing the 'unknown'.
// The warning about the 'unused' directive is misleading; it's a defensive measure.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface DiscussionTopicPageProps {
  params: Promise<unknown> | undefined; // Changed from any to unknown
}

export default function DiscussionTopicPage({ params }: DiscussionTopicPageProps): JSX.Element {
  const router = useRouter();

  // Safely unwrap params. If params is undefined, default to an empty object.
  // Then cast to DiscussionParams for type safety after unwrapping.
  // The 'use' hook requires a Promise.
  const resolvedParams: DiscussionParams = (params ? use(params) : {}) as DiscussionParams;
  const { discussionId } = resolvedParams;

  // Fetch content using the centralized function and explicitly type it
  // FIX: Allow 'null' as a possible return type for discussionContent
  const discussionContent: DiscussionContent | null = getDiscussionContent(discussionId);

  const handleReturnToMainDiscussions = (unreadCount: number, totalCount: number, lastPostTime: number) => {
    const queryParams = new URLSearchParams();
    queryParams.set('returnedDiscussionId', discussionId);
    queryParams.set('returnedUnread', unreadCount.toString());
    queryParams.set('returnedTotal', totalCount.toString());
    queryParams.set('returnedLastPost', lastPostTime.toString());

    router.push(`/student/classes/discussions?${queryParams.toString()}`);
  };

  useEffect(() => {
    if (!discussionContent) {
      // Use router.replace to prevent adding to history if discussion is not found
      router.replace("/student/classes/discussions");
    }
  }, [discussionContent, router]); // Dependency array: discussionContent, router

  if (!discussionContent) {
    // Show a loading/redirecting message while `useEffect` handles the redirect
    return <div className="p-6 text-center text-gray-500">Discussion topic not found. Redirecting...</div>;
  }

  return (
    <CommonDiscussionContent
      discussionId={discussionId}
      title={discussionContent.title}
      author={discussionContent.author}
      datePosted={discussionContent.title === "Week 4 Content" ? "Posted 7 April 18:30" : discussionContent.datePosted}
      mainContent={discussionContent.mainContent}
      initialReplies={discussionContent.initialReplies}
      initialMainPostTimestamp={discussionContent.initialMainPostTimestamp}
      onReturnToDiscussions={handleReturnToMainDiscussions}
    />
  );
}
