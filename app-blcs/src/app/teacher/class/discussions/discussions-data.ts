// --- Interfaces ---
export interface Reply {
  id: string
  author: string
  content: string
  date: string 
  timestamp: number 
  liked: boolean
  likeCount: number
  read: boolean
  parentId?: string
  replies?: Reply[]
}

export interface DiscussionContent {
  id: string 
  title: string
  author: string
  datePosted: string
  mainContent: string[]
  initialReplies: Reply[]
  initialMainPostTimestamp: number
  initialMainPostLikeCount: number
  unreadCount?: number
  totalReplies?: number
  lastPostTimestamp?: number
}

// --- Helper Functions ---
export const formatTimestampToLocal = (timestamp: number): string => {
  try {
    const date = new Date(timestamp)
    return date.toLocaleString("en-AU", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // Ensure 24-hour format
    })
  } catch (e) {
    console.error("Error formatting timestamp:", timestamp, e)
    return "N/A"
  }
}

export const countReplies = (repliesList?: Reply[]): number => {
  if (!repliesList) return 0
  let count = repliesList.length
  repliesList.forEach((r) => {
    if (r.replies && r.replies.length > 0) {
      count += countReplies(r.replies)
    }
  })
  return count
}

export const countUnreadReplies = (repliesList?: Reply[]): number => {
  if (!repliesList) return 0
  let count = 0
  repliesList.forEach((r) => {
    if (!r.read) count++
    if (r.replies && r.replies.length > 0) {
      count += countUnreadReplies(r.replies)
    }
  })
  return count
}

// --- Dynamic Discussion Storage ---
let dynamicDiscussions: { [key: string]: DiscussionContent } = {}
let hasBeenInitialized = false

// Load discussions from localStorage if available
const loadDiscussionsFromStorage = () => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("teacherDiscussions")
    const initialized = localStorage.getItem("discussionsInitialized")

    if (stored) {
      try {
        dynamicDiscussions = JSON.parse(stored)
      } catch (e) {
        console.error("Error parsing stored discussions:", e)
      }
    }

    hasBeenInitialized = initialized === "true"
  }
}

// Save discussions to localStorage
const saveDiscussionsToStorage = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("teacherDiscussions", JSON.stringify(dynamicDiscussions))
    localStorage.setItem("discussionsInitialized", "true")
  }
}

// Initialize with default discussions only on first load
const initializeDefaultDiscussions = () => {
  // Load from storage first
  loadDiscussionsFromStorage()

  // Only initialize with defaults if never been initialized before
  if (!hasBeenInitialized) {
    dynamicDiscussions = {
      week4: {
        id: "week4",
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
            timestamp: new Date("2025-04-07T23:08:00").getTime(),
            liked: false,
            likeCount: 0,
            read: false, 
          },
          {
            id: "2",
            author: "Gumball Waterson",
            content: "Is there a section where we can revise last week's contents?",
            date: "Posted 9 April 10:23",
            timestamp: new Date("2025-04-09T10:23:00").getTime(),
            liked: false,
            likeCount: 0,
            read: false, 
          },
          {
            id: "3",
            author: "Jimmy Neutron",
            content: "Where's next week's work? I'm already finished this week's.",
            date: "Posted 11 April 9:23",
            timestamp: new Date("2025-04-11T09:23:00").getTime(),
            liked: false,
            likeCount: 0,
            read: false, 
          },
        ],
        initialMainPostTimestamp: new Date("2025-04-07T18:30:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      assignment1: {
        id: "assignment1",
        title: "Assignment 1 HELP!!!!",
        author: "Sarah Reids",
        datePosted: "Posted 7 April 13:00",
        mainContent: [
          "Hi everyone,",
          "I'm really struggling with Assignment 1. I'm having trouble understanding the requirements for Question 3, particularly with the data analysis section. Has anyone started working on this, or could anyone offer some tips on how to approach it?",
          "Any help or guidance would be greatly appreciated! Good luck to everyone else working on it.",
        ],
        initialReplies: [],
        initialMainPostTimestamp: new Date("2025-04-07T13:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      week5: {
        id: "week5",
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
            timestamp: new Date("2025-04-14T10:05:00").getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "w5r2",
            author: "Bart Simpson",
            content: "Can we work in groups for this task?",
            date: "Posted 14 April 10:30",
            timestamp: new Date("2025-04-14T10:30:00").getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
        ],
        initialMainPostTimestamp: new Date("2025-04-14T09:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      "parent-teacher": {
        id: "parent-teacher",
        title: "Parent Teacher Conference",
        author: "Admin",
        datePosted: "Posted 7 April 2025 8:00",
        mainContent: [
          "Dear Parents and Teachers,",
          "We are pleased to announce our upcoming Parent Teacher Conference scheduled for next month. This is an excellent opportunity for parents to meet with teachers and discuss their child's progress, achievements, and areas for improvement.",
          "Please mark your calendars and we will send out individual appointment times soon.",
        ],
        initialReplies: [],
        initialMainPostTimestamp: new Date("2025-04-07T08:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      holiday: {
        id: "holiday",
        title: "What You Did On Holiday!",
        author: "Student Council",
        datePosted: "Posted 7 April 2025 9:00",
        mainContent: [
          "Welcome back everyone!",
          "We hope you all had a wonderful holiday break. We'd love to hear about your experiences! Please share what you did during the holidays - whether you traveled, spent time with family, learned something new, or just relaxed at home.",
          "Feel free to share photos, stories, or just a quick summary of your holiday highlights!",
        ],
        initialReplies: [],
        initialMainPostTimestamp: new Date("2025-04-07T09:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      "assignment2-team": {
        id: "assignment2-team",
        title: "Assignment 2 Find Team",
        author: "Mr. Adams",
        datePosted: "Posted 7 April 2025 11:00",
        mainContent: [
          "Students,",
          "Assignment 2 is a group project that requires teams of 3-4 students. Please use this discussion to find teammates and form your groups.",
          "Remember to consider each other's strengths and availability when forming teams. The deadline for team formation is next Friday.",
        ],
        initialReplies: [],
        initialMainPostTimestamp: new Date("2025-04-07T11:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
      "assignment2-discussion": {
        id: "assignment2-discussion",
        title: "Assignment 2 Discussion",
        author: "Mr. Adams",
        datePosted: "Posted 7 April 2025 13:00",
        mainContent: [
          "Class,",
          "This thread is for discussing Assignment 2 requirements, asking questions, and sharing resources that might be helpful for everyone.",
          "Please feel free to ask questions about the assignment criteria, deadlines, or any clarifications you might need.",
        ],
        initialReplies: [],
        initialMainPostTimestamp: new Date("2025-04-07T13:00:00").getTime(),
        initialMainPostLikeCount: 0,
      },
    }

    hasBeenInitialized = true
    saveDiscussionsToStorage()
  }
}

// Call initialization once when the module loads
initializeDefaultDiscussions()

// --- CRUD Operations ---
export const createDiscussion = (title: string, content: string, author = "Kevin Knowles"): string => {
  const id = `discussion-${Date.now()}`
  const now = Date.now()

  const newDiscussion: DiscussionContent = {
    id,
    title,
    author,
    datePosted: formatTimestampToLocal(now),
    mainContent: content.split("\n\n").filter((p) => p.trim()),
    initialReplies: [],
    initialMainPostTimestamp: now,
    initialMainPostLikeCount: 0,
  }

  dynamicDiscussions[id] = newDiscussion
  saveDiscussionsToStorage()
  return id
}

export const deleteDiscussion = (discussionId: string): boolean => {
  if (dynamicDiscussions[discussionId]) {
    delete dynamicDiscussions[discussionId]
    saveDiscussionsToStorage()
    return true
  }
  return false
}

export const updateDiscussion = (discussionId: string, title: string, content: string): boolean => {
  if (dynamicDiscussions[discussionId]) {
    dynamicDiscussions[discussionId].title = title
    dynamicDiscussions[discussionId].mainContent = content.split("\n\n").filter((p) => p.trim())
    saveDiscussionsToStorage()
    return true
  }
  return false
}

export const getAllDiscussionIds = (): string[] => {
  return Object.keys(dynamicDiscussions)
}

// --- Centralized Discussion Data Function ---
export function getDiscussionContent(discussionId: string): DiscussionContent | null {
  return dynamicDiscussions[discussionId] || null
}

// --- Function to get all discussions for the list page ---
export function getAllDiscussions(): DiscussionContent[] {
  const allDiscussions: DiscussionContent[] = []

  // Get all discussions from our dynamic storage
  Object.values(dynamicDiscussions).forEach((content) => {
    const total = countReplies(content.initialReplies)
    const unread = countUnreadReplies(content.initialReplies)

    let lastPostTime = content.initialMainPostTimestamp
    const findLatestReplyTimestamp = (repliesList: Reply[]) => {
      repliesList.forEach((reply) => {
        if (reply.timestamp > lastPostTime) {
          lastPostTime = reply.timestamp
        }
        if (reply.replies && reply.replies.length > 0) {
          findLatestReplyTimestamp(reply.replies)
        }
      })
    }
    findLatestReplyTimestamp(content.initialReplies)

    allDiscussions.push({
      ...content,
      unreadCount: unread,
      totalReplies: total,
      lastPostTimestamp: lastPostTime,
    })
  })

  // Sort by most recent first
  return allDiscussions.sort((a, b) => b.initialMainPostTimestamp - a.initialMainPostTimestamp)
}


// Helper to recursively update replies
const updateRepliesRecursive = (repliesList: Reply[], updateFn: (reply: Reply) => Reply): Reply[] => {
  return repliesList.map((reply) => {
    const updatedReply = updateFn(reply);
    if (updatedReply.replies && updatedReply.replies.length > 0) {
      updatedReply.replies = updateRepliesRecursive(updatedReply.replies, updateFn);
    }
    return updatedReply;
  });
};

export const addReplyToDiscussion = (discussionId: string, newReply: Reply, parentId?: string): boolean => {
  const discussion = dynamicDiscussions[discussionId];
  if (!discussion) return false;

  if (parentId) {
    // Find and add to nested reply
    const addNestedReply = (repliesList: Reply[]): Reply[] => {
      return repliesList.map(reply => {
        if (reply.id === parentId) {
          return {
            ...reply,
            replies: [...(reply.replies || []), newReply],
          };
        }
        if (reply.replies && reply.replies.length > 0) {
          return { ...reply, replies: addNestedReply(reply.replies) };
        }
        return reply;
      });
    };
    discussion.initialReplies = addNestedReply(discussion.initialReplies);
  } else {
    // Add to top-level replies
    discussion.initialReplies.push(newReply);
  }
  saveDiscussionsToStorage();
  return true;
};

export const updateReplyLikeStatus = (discussionId: string, replyId: string, liked: boolean): boolean => {
  const discussion = dynamicDiscussions[discussionId];
  if (!discussion) return false;

  const updateLike = (reply: Reply): Reply => {
    if (reply.id === replyId) {
      return {
        ...reply,
        liked: liked,
        likeCount: Math.max(0, reply.likeCount + (liked ? 1 : -1)),
      };
    }
    return reply;
  };

  discussion.initialReplies = updateRepliesRecursive(discussion.initialReplies, updateLike);
  saveDiscussionsToStorage();
  return true;
};

export const markReplyAsRead = (discussionId: string, replyId: string): boolean => {
  const discussion = dynamicDiscussions[discussionId];
  if (!discussion) return false;

  const markRead = (reply: Reply): Reply => {
    if (reply.id === replyId) {
      return { ...reply, read: true };
    }
    return reply;
  };

  discussion.initialReplies = updateRepliesRecursive(discussion.initialReplies, markRead);
  saveDiscussionsToStorage();
  return true;
};

export const markAllRepliesAsReadInDiscussion = (discussionId: string): boolean => {
  const discussion = dynamicDiscussions[discussionId];
  if (!discussion) return false;

  const markAllRead = (reply: Reply): Reply => ({ ...reply, read: true });
  discussion.initialReplies = updateRepliesRecursive(discussion.initialReplies, markAllRead);
  saveDiscussionsToStorage();
  return true;
};

export const deleteReplyFromDiscussion = (discussionId: string, replyId: string): boolean => {
  const discussion = dynamicDiscussions[discussionId];
  if (!discussion) return false;

  const filterRepliesRecursive = (repliesList: Reply[]): Reply[] => {
    return repliesList.filter(reply => {
      if (reply.id === replyId) return false; // Remove this reply
      if (reply.replies && reply.replies.length > 0) {
        reply.replies = filterRepliesRecursive(reply.replies);
      }
      return true;
    });
  };

  discussion.initialReplies = filterRepliesRecursive(discussion.initialReplies);
  saveDiscussionsToStorage();
  return true;
};

// --- Reset function for development/testing ---
export const resetDiscussionsToDefault = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("teacherDiscussions")
    localStorage.removeItem("discussionsInitialized")
    hasBeenInitialized = false
    dynamicDiscussions = {}
    initializeDefaultDiscussions() // Re-initialize after reset
  }
}
