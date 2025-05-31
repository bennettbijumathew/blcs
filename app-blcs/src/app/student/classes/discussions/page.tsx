'use client'

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  StarIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline"
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid"

// Import the centralized data and helper functions from the dynamic route file
import { getDiscussionContent, countReplies, countUnreadReplies, formatTimestampToLocal } from "./[discussionId]/page";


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

// Function to generate the initial discussion data for the main page
const generateInitialDiscussionsData = (): Discussion[] => {
  // Define the IDs of your dynamic discussions
  const dynamicDiscussionIds = ["week4", "assignment1", "week5"]; // Add all dynamic discussion IDs here

  // Define static discussions if any (those without a dedicated dynamic page)
  const staticDiscussions: Omit<Discussion, 'unreadCount' | 'totalCount' | 'lastPost'>[] = [
    {
      id: "parent-teacher",
      name: "Parent Teacher Conference",
      starred: true,
      dateOpened: "07/04/25 8:00",
    },
    {
      id: "holiday",
      name: "What You Did On Holiday!",
      starred: false,
      dateOpened: "07/04/25 9:00",
    },
    {
      id: "assignment2-team",
      name: "Assignment 2 Find Team",
      starred: false,
      dateOpened: "07/04/25 11:00",
    },
    {
      id: "assignment2-discussion",
      name: "Assignment 2 Discussion",
      starred: false,
      dateOpened: "07/04/25 13:00",
    },
  ];

  // Combine and populate data
  const allDiscussions: Discussion[] = [];

  // Populate dynamic discussions
  dynamicDiscussionIds.forEach(id => {
    const content = getDiscussionContent(id);
    if (content) {
      const total = countReplies(content.initialReplies);
      const unread = countUnreadReplies(content.initialReplies);
      const lastPostTime = content.initialReplies.reduce((latest, reply) => {
        return Math.max(latest, reply.timestamp);
      }, content.initialMainPostTimestamp); // Find the latest timestamp among main post and replies

      allDiscussions.push({
        id: id,
        name: content.title,
        starred: id === "assignment1", // Maintain initial starred status if desired
        unreadCount: unread,
        totalCount: total,
        dateOpened: content.datePosted,
        lastPost: formatTimestampToLocal(lastPostTime),
      });
    }
  });

  // Populate static discussions (with default counts if no dynamic content)
  staticDiscussions.forEach(staticDisc => {
    // If you ever want to make these dynamic, add them to dynamicDiscussionIds
    // For now, they use hardcoded counts
    allDiscussions.push({
      ...staticDisc,
      unreadCount: 16, // Default for static ones
      totalCount: 24,  // Default for static ones
      lastPost: "24/04/25 18:00", // Default for static ones
    });
  });

  return allDiscussions;
};


export default function Discussions() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  // Initialize with the dynamically generated data
  const [discussions, setDiscussions] = useState<Discussion[]>(() => generateInitialDiscussionsData());
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const returnedDiscussionId = searchParams.get('returnedDiscussionId');
    const returnedUnread = searchParams.get('returnedUnread');
    const returnedTotal = searchParams.get('returnedTotal');
    const returnedLastPost = searchParams.get('returnedLastPost');

    if (returnedDiscussionId) {
      setDiscussions(prev =>
        prev.map(d => {
          if (d.id === returnedDiscussionId) {
            return {
              ...d,
              unreadCount: returnedUnread !== null ? parseInt(returnedUnread, 10) : d.unreadCount,
              totalCount: returnedTotal !== null ? parseInt(returnedTotal, 10) : d.totalCount,
              lastPost: returnedLastPost !== null ? formatTimestampToLocal(Number(returnedLastPost)) : d.lastPost, // Ensure timestamp is number
            };
          }
          return d;
        })
      );
      // Clean up URL parameters after processing
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete('returnedDiscussionId');
      newUrl.searchParams.delete('returnedUnread');
      newUrl.searchParams.delete('returnedTotal');
      newUrl.searchParams.delete('returnedLastPost');
      router.replace(newUrl.pathname + newUrl.search);
    }

    // Check if the global 'mark all as read' flag is set when this page loads
    if (typeof window !== 'undefined') {
        const globalMarkAllAsReadFlag = localStorage.getItem('globalMarkAllDiscussionsAsRead');
        if (globalMarkAllAsReadFlag === 'true') {
            setDiscussions(prev => prev.map(d => ({ ...d, unreadCount: 0 })));
            // Remove the flag immediately after applying it
            localStorage.removeItem('globalMarkAllDiscussionsAsRead');
        }
    }

  }, [searchParams, router]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  // Corrected: filteredTopics is now used in filteredDiscussions
  const allFilteredTopics = discussions.filter(topic =>
    topic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDiscussionClick = (discussion: Discussion): void => {
    // Only set the 'markWeek4AsReadOnLoad' for week4, not the global one.
    // This specific flag is for Week 4's initial entry behavior
    // localStorage.setItem('markWeek4AsReadOnLoad', 'true'); // Remove this line from here.
    // It's handled by the specific useEffect in page.tsx for week4
    router.push(`/student/classes/discussions/${discussion.id}`);
  };

  const toggleStar = (discussionId: string): void => {
    setDiscussions(prev =>
      prev.map(d => (d.id === discussionId ? { ...d, starred: !d.starred } : d))
    )
  }

  const markAllAsRead = (): void => {
    setDiscussions(prev => prev.map(d => ({ ...d, unreadCount: 0 })));

    // Set a global flag in localStorage. This flag will be removed on page load.
    if (typeof window !== 'undefined') {
      localStorage.setItem('globalMarkAllDiscussionsAsRead', 'true');
    }
  }

  const filteredDiscussions = allFilteredTopics.filter(d => { // Changed from `discussions.filter` to `allFilteredTopics.filter`
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Read" && d.unreadCount === 0) ||
      (activeFilter === "Unread" && d.unreadCount > 0) ||
      (activeFilter === "Starred" && d.starred)
    return matchesFilter // matchesSearch is already handled by allFilteredTopics
  })

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredDiscussions.length / itemsPerPage)
  const paginatedDiscussions = filteredDiscussions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="border-b-2 border-gray-500 pb-2 mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Discussions</h1>
        {/* Mark all as Read */}
        <button
          onClick={markAllAsRead}
          className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          <span>Mark all as Read</span>
          <EnvelopeIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex items-center justify-between mb-6 gap-4">
        {/* Search */}
        <div className="relative w-96">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Filters */}
        <div className="flex gap-2">
          {["All", "Read", "Unread", "Starred"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeFilter === filter
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "text-black border border-gray-300 hover:bg-gray-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Discussions Table */}
      <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                Discussion Name
              </th>
              <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                Starred
              </th>
              <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                Interactions
              </th>
              <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                Date Opened
              </th>
              <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                Last Post
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedDiscussions.length > 0 ? (
              paginatedDiscussions.map((discussion) => (
                <tr
                  key={discussion.id}
                  className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="p-4">
                    <button
                      onClick={() => handleDiscussionClick(discussion)}
                      className="text-black font-medium"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            discussion.unreadCount > 0
                              ? "font-semibold"
                              : "font-normal"
                          }
                        >
                          {discussion.name}
                        </span>
                      </div>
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
                    <div className="flex items-center space-x-2">
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                        {discussion.unreadCount}
                      </span>
                      <span className="bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                        {discussion.totalCount}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">{discussion.dateOpened}</td>
                  <td className="p-4">{discussion.lastPost}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No discussions to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-6">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-3 py-2 rounded-md transition-colors ${
              currentPage === page
                ? "bg-green-600 text-white hover:bg-green-700"
                : "text-black border border-gray-300 hover:bg-gray-50"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
