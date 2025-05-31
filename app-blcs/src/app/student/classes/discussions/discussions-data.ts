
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
  title: string;
  author: string;
  datePosted: string;
  mainContent: string[];
  initialReplies: Reply[];
  initialMainPostTimestamp: number;
}

// --- Helper Functions ---
export const formatTimestampToLocal = (timestamp: number | string): string => {
  try {
    const date = new Date(Number(timestamp));
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(2);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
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
        initialReplies: [],
        initialMainPostTimestamp: new Date('2025-04-07T13:00:00').getTime(),
      };
    case "week5":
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
