'use client'
// ===============================================================================
// Fking i have no idea what i made.
// ===============================================================================

import { useState, useEffect, JSX, useCallback, use } from "react" // Import `use` hook
import { HandThumbUpIcon, ChatBubbleLeftIcon, EnvelopeIcon } from "@heroicons/react/24/outline"
import { useRouter, useSearchParams } from "next/navigation" // Keep useRouter, useSearchParams as they are used indirectly or for cleanup
import RichTextEditor from "../rich-text-editor"


// Define Reply interface
interface Reply {
  id: string
  author: string
  content: string
  date: string // Keep for display
  timestamp: number // For sorting/comparison
  liked: boolean
  likeCount: number
  read: boolean
  parentId?: string
  replies?: Reply[]
}

// Define DiscussionContent interface for the data structure
interface DiscussionContent {
  title: string;
  author: string;
  datePosted: string;
  mainContent: string[];
  initialReplies: Reply[];
  initialMainPostTimestamp: number;
}

// Student info (kept local as it's specific to the current user's replies)
const student = {
  name: 'Cameron Wolley'
}

// Helper to format a timestamp to "DD/MM/YY HH:MM"
export const formatTimestampToLocal = (timestamp: number | string): string => { // Exported for use in Discussions.tsx
  try {
    const date = new Date(Number(timestamp));
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = String(date.getFullYear()).slice(2); // Get last two digits of year
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  } catch (e) {
    console.error("Error formatting timestamp:", timestamp, e);
    return 'N/A'; // Fallback for invalid timestamps
  }
};

// ===============================================================================
// CENTRALIZED DISCUSSION DATA FUNCTION
// This function contains all initial content and replies for each discussion
// ===============================================================================
export function getDiscussionContent(discussionId: string): DiscussionContent | null {
  switch (discussionId) {
    case "week4":
      return {
        title: "Week 4 Content",
        author: "Kevin Knowles",
        datePosted: "Posted 7 April 18:30",
        mainContent: [
          "Dear Students,",
          "This week, we focused on expanding our vocabulary by exploring a variety of new words. We learned terms related to everyday activities, emotions, and descriptive adjectives that help us communicate more effectively. Understanding the meanings and proper usage of these words enhances our ability to express ideas clearly and confidently. Additionally, we practiced incorporating these words into sentences and conversations, which aids in reinforcing our learning and improving overall language skills. Engaging with new vocabulary not only enriches our language but also boosts our confidence in speaking and writing.",
        ],
        initialReplies: [
          {
            id: "1",
            author: "Darwin Waterson",
            content: "Where would I find week 4 learning materials?",
            date: "Posted 7 April 23:08",
            timestamp: new Date('2025-04-07T23:08:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "2",
            author: "Gumball Waterson",
            content: "Is there a section where we can revise last weeks contents?",
            date: "Posted 9 April 10:23",
            timestamp: new Date('2025-04-09T10:23:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "3",
            author: "Jimmy Neutron",
            content: "Where's next weeks work im already finished this weeks.",
            date: "Posted 11 April 9:23",
            timestamp: new Date('2025-04-11T09:23:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
        ],
        initialMainPostTimestamp: new Date('2025-04-07T18:30:00').getTime(),
      };
    case "assignment1":
      return {
        title: "Assignment 1 HELP!!!!",
        author: "Sarah Reids",
        datePosted: "Posted 7 April 13:00",
        mainContent: [
          "Hi everyone,",
          "I'm really struggling with Assignment 1. I'm having trouble understanding the requirements for Question 3, particularly with the data analysis section. Has anyone started working on this, or could anyone offer some tips on how to approach it?",
          "Any help or guidance would be greatly appreciated! Good luck to everyone else working on it.",
        ],
        initialReplies: [], // No initial replies for Assignment 1
        initialMainPostTimestamp: new Date('2025-04-07T13:00:00').getTime(),
      };
    // Add other discussions here if they become dynamic
    case "week5": // Example for a new dynamic discussion
      return {
        title: "Week 5 Discussion Task",
        author: "Mr. Adams",
        datePosted: "Posted 14 April 09:00",
        mainContent: [
          "Hello class,",
          "This week's discussion task focuses on critical thinking and problem-solving. Please review the case study provided in your learning materials and be prepared to discuss your proposed solutions.",
        ],
        initialReplies: [
          {
            id: "w5r1",
            author: "Lisa Simpson",
            content: "Do we need to submit our solutions in writing before the discussion?",
            date: "Posted 14 April 10:05",
            timestamp: new Date('2025-04-14T10:05:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "w5r2",
            author: "Bart Simpson",
            content: "Can we work in groups for this task?",
            date: "Posted 14 April 10:30",
            timestamp: new Date('2025-04-14T10:30:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
        ],
        initialMainPostTimestamp: new Date('2025-04-14T09:00:00').getTime(),
      };
    default:
      return null;
  }
}

// Helper to count replies (re-exported for use in Discussions.tsx)
export const countReplies = (repliesList?: Reply[]): number => { // Make it accept optional
  if (!repliesList) return 0;
  let count = repliesList.length;
  repliesList.forEach(r => {
    if (r.replies && r.replies.length > 0) {
      count += countReplies(r.replies);
    }
  });
  return count;
};

// Helper to count unread replies (re-exported for use in Discussions.tsx)
export const countUnreadReplies = (repliesList?: Reply[]): number => { // Make it accept optional
  if (!repliesList) return 0;
  let count = 0;
  repliesList.forEach(r => {
    if (!r.read) count++;
    if (r.replies && r.replies.length > 0) {
      count += countUnreadReplies(r.replies);
    }
  });
  return count;
};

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
  // const router = useRouter(); // Error: 'router' is assigned a value but never used. Removed as it's not directly used here.
  // const searchParams = useSearchParams(); // Error: 'useSearchParams' is defined but never used. Removed as it's not directly used here.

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
  }, []); // Memoize this function, it doesn't depend on external state

  // Use this state to store the replies, which can be modified
  const [replies, setReplies] = useState<Reply[]>(initialReplies);


  useEffect(() => {
    // This effect runs when initialReplies prop changes (due to discussionId change)
    // or when the component mounts/re-renders for a new discussion.

    let updatedReplies = [...initialReplies]; // Start with a fresh copy of initial replies

    // 1. Check for global "mark all as read" flag
    if (typeof window !== 'undefined') {
      const globalMarkAllAsReadFlag = localStorage.getItem('globalMarkAllDiscussionsAsRead');
      if (globalMarkAllAsReadFlag === 'true') {
        updatedReplies = markRepliesAsReadRecursive(initialReplies);
        // IMPORTANT: DO NOT REMOVE THE FLAG HERE. Discussions.tsx will remove it on its load.
        // localStorage.removeItem('globalMarkAllDiscussionsAsRead'); // REMOVE THIS LINE
      }
    }

    setReplies(updatedReplies); // Set the replies state based on the flag

    setMainLiked(false); // Reset like state for main post
    setMainLikeCount(0);
    setLastPostTime(initialMainPostTimestamp); // Reset last post time
    setReplyingTo(null); // Clear any active reply editor
    setShowMainReplyEditor(false); // Hide the main reply editor
  }, [initialReplies, discussionId, initialMainPostTimestamp, markRepliesAsReadRecursive]);


  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showMainReplyEditor, setShowMainReplyEditor] = useState(false);

  const [unreadCount, setUnreadCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  // This effect recalculates counts and lastPostTime whenever replies state changes.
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
  }, [replies, initialMainPostTimestamp]); // Dependencies for recalculation

  useEffect(() => {
    calculateCounts(); // Recalculate on replies or initialMainPostTimestamp change
  }, [calculateCounts]); // Dependency on the memoized function

  // This effect handles the specific 'mark all as read' behavior for 'week4'
  // based on localStorage. It needs to check the specific discussionId.
  // This is separate from the global "mark all as read" which applies to all.
  const markAllRepliesAsRead = useCallback(() => {
    setReplies(prev => markRepliesAsReadRecursive(prev));
    // Do NOT clear the global flag here. The global flag is only cleared by Discussions.tsx
    // or when this page loads (if the global flag was set by Discussions.tsx).
    // This button only affects the local state of *this* discussion.
  }, [markRepliesAsReadRecursive]); // markAllRepliesAsRead depends on markRepliesAsReadRecursive

  useEffect(() => {
    if (discussionId === "week4" && typeof window !== 'undefined') {
      const markAsReadFlag = localStorage.getItem('markWeek4AsReadOnLoad');
      if (markAsReadFlag === 'true') {
        markAllRepliesAsRead();
        localStorage.removeItem('markWeek4AsReadOnLoad'); // Clear the specific flag after use
      }
    }
  }, [discussionId, markAllRepliesAsRead]);


  const handleBackToDiscussions = () => {
    onReturnToDiscussions(unreadCount, totalCount, lastPostTime);
  };

  const toggleMainLike = () => {
    setMainLiked(prev => {
      const newLiked = !prev;
      setMainLikeCount(newLiked ? 1 : 0);
      return newLiked;
    });
  };

  const handleSendReply = (content: string, parentId?: string) => {
    const now = Date.now();
    const newReply: Reply = {
      id: now.toString(),
      author: student.name,
      content,
      date: `Posted ${new Date(now).toLocaleDateString()} ${new Date(now).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false })}`,
      timestamp: now,
      liked: false,
      likeCount: 0,
      read: true, // Mark own replies as read by default
      parentId,
    };

    if (parentId) {
      setReplies(prev => addReplyToParent(prev, parentId, newReply));
    } else {
      setReplies(prev => [...prev, newReply]);
    }

    setReplyingTo(null);
    setShowMainReplyEditor(false);
    // lastPostTime will be updated by the calculateCounts effect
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

interface DiscussionTopicPageProps {
  params: Promise<{ discussionId: string }> | { discussionId: string }; // params can be a Promise or object
}

export default function DiscussionTopicPage({ params }: DiscussionTopicPageProps): JSX.Element {
  const router = useRouter();

  // Use React.use() to unwrap the params promise if it's a promise
  // Corrected: Removed `any` type
  const unwrappedParams = typeof (params as Promise<{ discussionId: string }>).then === 'function'
    ? use(params as Promise<{ discussionId: string }>)
    : (params as { discussionId: string });

  const { discussionId } = unwrappedParams;

  // Fetch content using the centralized function
  const discussionContent = getDiscussionContent(discussionId);

  const handleReturnToMainDiscussions = (unreadCount: number, totalCount: number, lastPostTime: number) => {
    // Navigate back to the main discussions page, passing updated counts and last post time
    const queryParams = new URLSearchParams();
    queryParams.set('returnedDiscussionId', discussionId);
    queryParams.set('returnedUnread', unreadCount.toString());
    queryParams.set('returnedTotal', totalCount.toString());
    // Ensure the timestamp is passed as a string representation of a number
    queryParams.set('returnedLastPost', lastPostTime.toString());

    router.push(`/student/classes/discussions?${queryParams.toString()}`);
  };

  // Corrected: Moved conditional useEffect inside a useCallback or ensure it's not conditional
  // The original conditional `useEffect` was violating the Rules of Hooks.
  // Instead, we will always call `useEffect` and put the condition inside it.
  useEffect(() => {
    if (!discussionContent) {
      // If it's any other discussionId, immediately redirect back to the main discussions page
      // Using window.location.replace for a full reload in case of an invalid ID,
      // ensuring Discussions.tsx is fresh.
      if (typeof window !== 'undefined') {
        window.location.replace("/student/classes/discussions");
      }
    }
  }, [discussionContent, router]); // Add discussionContent to dependencies

  if (!discussionContent) {
    // Optionally render a loading/redirecting message while the effect runs
    return <div className="p-6 text-center text-gray-500">Discussion topic not found. Redirecting...</div>;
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
  );
}


