// --- Interfaces ---
export interface Reply {
  id: string;
  author: string;
  content: string;
  date: string; // Keep for display
  timestamp: number; // For sorting/comparison
  liked: boolean;
  likeCount: number;
  read: boolean;
  parentId?: string;
  replies?: Reply[];
}

export interface DiscussionContent {
  id: string; // Added ID to DiscussionContent
  title: string;
  author: string;
  datePosted: string;
  mainContent: string[];
  initialReplies: Reply[];
  initialMainPostTimestamp: number;
  // Optional properties for pre-calculated summary data, used by the list page
  unreadCount?: number;
  totalReplies?: number;
  lastPostTimestamp?: number;
}

// --- Helper Functions ---
export const formatTimestampToLocal = (timestamp: number): string => {
  try {
    const date = new Date(timestamp);
    // Use 'en-AU' locale for consistent Australian date/time formatting.
    // This will format as DD/MM/YY HH:MM (24-hour)
    return date.toLocaleString('en-AU', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false, // Ensure 24-hour format
    });
  } catch (e) {
    console.error("Error formatting timestamp:", timestamp, e);
    return 'N/A';
  }
};

export const countReplies = (repliesList?: Reply[]): number => {
  if (!repliesList) return 0;
  let count = repliesList.length;
  repliesList.forEach(r => {
    if (r.replies && r.replies.length > 0) {
      count += countReplies(r.replies);
    }
  });
  return count;
};

export const countUnreadReplies = (repliesList?: Reply[]): number => {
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

// --- Centralized Discussion Data Function ---
// This function now returns the detailed content for a single discussion
export function getDiscussionContent(discussionId: string): DiscussionContent | null {
  // Directly return the detailed content for dynamic discussions
  switch (discussionId) {
    case "week4":
      return {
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
            timestamp: new Date('2025-04-07T23:08:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "2",
            author: "Gumball Waterson",
            content: "Is there a section where we can revise last week's contents?",
            date: "Posted 9 April 10:23",
            timestamp: new Date('2025-04-09T10:23:00').getTime(),
            liked: false,
            likeCount: 0,
            read: false,
          },
          {
            id: "3",
            author: "Jimmy Neutron",
            content: "Where's next week's work? I'm already finished this week's.",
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
        initialMainPostTimestamp: new Date('2025-04-07T13:00:00').getTime(),
      };
    case "week5":
      return {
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

// --- New: Function to get all discussions for the list page ---
export function getAllDiscussions(): DiscussionContent[] {
  // Define the IDs of your dynamic discussions
  const dynamicDiscussionIds = ["week4", "assignment1", "week5"];

  // Define static discussions (those without a dedicated dynamic page content)
  // These will have default values for counts/timestamps
  const staticDiscussions: Omit<DiscussionContent, 'mainContent' | 'initialReplies' | 'initialMainPostTimestamp'>[] = [
    {
      id: "parent-teacher",
      title: "Parent Teacher Conference",
      author: "Admin",
      datePosted: "Posted 7 April 2025 8:00",
    },
    {
      id: "holiday",
      title: "What You Did On Holiday!",
      author: "Student Council",
      datePosted: "Posted 7 April 2025 9:00",
    },
    {
      id: "assignment2-team",
      title: "Assignment 2 Find Team",
      author: "Mr. Adams",
      datePosted: "Posted 7 April 2025 11:00",
    },
    {
      id: "assignment2-discussion",
      title: "Assignment 2 Discussion",
      author: "Mr. Adams",
      datePosted: "Posted 7 April 2025 13:00",
    },
  ];

  const allDiscussions: DiscussionContent[] = [];

  // Populate dynamic discussions with their full content and calculated summaries
  dynamicDiscussionIds.forEach(id => {
    const content = getDiscussionContent(id);
    if (content) {
      const total = countReplies(content.initialReplies);
      const unread = countUnreadReplies(content.initialReplies);

      let lastPostTime = content.initialMainPostTimestamp;
      const findLatestReplyTimestamp = (repliesList: Reply[]) => {
        repliesList.forEach(reply => {
          if (reply.timestamp > lastPostTime) {
            lastPostTime = reply.timestamp;
          }
          if (reply.replies && reply.replies.length > 0) {
            findLatestReplyTimestamp(reply.replies);
          }
        });
      };
      findLatestReplyTimestamp(content.initialReplies);

      allDiscussions.push({
        ...content, // Include all original content properties
        unreadCount: unread,
        totalReplies: total,
        lastPostTimestamp: lastPostTime,
      });
    }
  });

  // Populate static discussions with default summary data
  staticDiscussions.forEach(staticDisc => {
    allDiscussions.push({
      ...staticDisc,
      mainContent: ["Default content for static discussion."], // Provide dummy content
      initialReplies: [], // No initial replies for static mock
      initialMainPostTimestamp: new Date(staticDisc.datePosted).getTime(), // Convert datePosted to timestamp
      unreadCount: 16, // Default for static ones
      totalReplies: 24,  // Default for static ones
      lastPostTimestamp: new Date('2025-04-24T18:00:00').getTime(), // Default for static ones
    });
  });

  return allDiscussions;
}
