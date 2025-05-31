'use client';

import { useState, useEffect, Suspense, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { EnvelopeIcon, MagnifyingGlassIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// Corrected import path to './discussions-data' as it's in the same directory
import {
  getAllDiscussions,
  DiscussionContent,
  formatTimestampToLocal,
  countReplies,
  countUnreadReplies,
  Reply // Import Reply interface for type safety in generateInitialDiscussionsData
} from './discussions-data';

// Define Discussion interface (keep consistent)
interface Discussion {
  id: string;
  name: string;
  starred: boolean;
  unreadCount: number;
  totalCount: number;
  dateOpened: string; // This is the date the main discussion was opened/posted
  lastPost: string; // This is the formatted string of the latest reply/main post
  lastPostTimestamp: number; // Raw timestamp for sorting/comparison
}

// Function to generate the initial discussion data for the main page
// MOVED OUTSIDE THE COMPONENT to resolve "Cannot find name 'generateInitialDiscussionsData'"
const generateInitialDiscussionsData = (): Discussion[] => {
  const fetchedDiscussions: DiscussionContent[] = getAllDiscussions();

  const allDiscussions: Discussion[] = fetchedDiscussions.map(content => {
    const total = countReplies(content.initialReplies);
    const unread = countUnreadReplies(content.initialReplies);

    let lastPostTime = content.initialMainPostTimestamp;

    // Explicitly define the recursive helper function for finding the latest timestamp
    function findLatestReplyTimestampRecursive(repliesList?: Reply[]) {
      if (!repliesList) return;
      repliesList.forEach(reply => {
        if (reply.timestamp > lastPostTime) {
          lastPostTime = reply.timestamp;
        }
        if (reply.replies && reply.replies.length > 0) {
          findLatestReplyTimestampRecursive(reply.replies);
        }
      });
    }

    findLatestReplyTimestampRecursive(content.initialReplies); // Call the helper

    return {
      id: content.id || '',
      name: content.title,
      starred: content.id === "assignment1", // Adjust as needed
      unreadCount: unread,
      totalCount: total,
      dateOpened: content.datePosted,
      lastPost: formatTimestampToLocal(lastPostTime),
      lastPostTimestamp: lastPostTime,
    };
  });

  return allDiscussions;
};


// Create a separate component that uses useSearchParams, wrapped by Suspense
function DiscussionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  // Initialize with the dynamically generated data
  const [discussions, setDiscussions] = useState<Discussion[]>(() => generateInitialDiscussionsData());
  const [currentPage, setCurrentPage] = useState(1);

  // Use useCallback for refreshDiscussions to prevent unnecessary re-creations
  const refreshDiscussions = useCallback(() => {
    const fetchedDiscussions: DiscussionContent[] = getAllDiscussions();

    const summaries: Discussion[] = fetchedDiscussions.map(content => {
      const unread = content.unreadCount !== undefined ? content.unreadCount : 0;
      const total = content.totalReplies !== undefined ? content.totalReplies : 0;
      const lastPostTime = content.lastPostTimestamp !== undefined ? content.lastPostTimestamp : content.initialMainPostTimestamp;

      return {
        id: content.id,
        name: content.title,
        starred: content.id === "assignment1",
        unreadCount: unread,
        totalCount: total,
        dateOpened: content.datePosted,
        lastPost: formatTimestampToLocal(lastPostTime),
        lastPostTimestamp: lastPostTime,
      };
    });

    const returnedDiscussionId = searchParams.get('returnedDiscussionId');
    if (returnedDiscussionId) {
      const returnedUnread = parseInt(searchParams.get('returnedUnread') || '0', 10);
      const returnedTotal = parseInt(searchParams.get('returnedTotal') || '0', 10);
      const returnedLastPost = parseInt(searchParams.get('returnedLastPost') || '0', 10);

      setDiscussions(prev =>
        prev.map(d => {
          if (d.id === returnedDiscussionId) {
            return {
              ...d,
              unreadCount: returnedUnread,
              totalCount: returnedTotal,
              lastPost: formatTimestampToLocal(returnedLastPost),
              lastPostTimestamp: returnedLastPost,
            };
          }
          return d;
        })
      );
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete('returnedDiscussionId');
      newUrl.searchParams.delete('returnedUnread');
      newUrl.searchParams.delete('returnedTotal');
      newUrl.searchParams.delete('returnedLastPost');
      router.replace(newUrl.pathname + newUrl.search);
    } else {
        setDiscussions(summaries);
    }
  }, [searchParams, router]);

  useEffect(() => {
    refreshDiscussions();

    if (typeof window !== 'undefined') {
        const globalMarkAllAsReadFlag = localStorage.getItem('globalMarkAllDiscussionsAsRead');
        if (globalMarkAllAsReadFlag === 'true') {
            setDiscussions(prev => prev.map(d => ({ ...d, unreadCount: 0 })));
            localStorage.removeItem('globalMarkAllDiscussionsAsRead');
        }
    }

  }, [refreshDiscussions]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const allFilteredTopics = discussions.filter(topic =>
    topic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDiscussionLink = (discussionId: string): string => {
    return `/student/classes/discussions/${discussionId}`;
  };

  const toggleStar = (discussionId: string): void => {
    setDiscussions(prev =>
      prev.map(d => (d.id === discussionId ? { ...d, starred: !d.starred } : d))
    );
  };

  const markAllAsRead = (): void => {
    setDiscussions(prev => prev.map(d => ({ ...d, unreadCount: 0 })));
    if (typeof window !== 'undefined') {
      localStorage.setItem('globalMarkAllDiscussionsAsRead', 'true');
    }
  };

  const filteredDiscussions = allFilteredTopics.filter(d => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Read" && d.unreadCount === 0) ||
      (activeFilter === "Unread" && d.unreadCount > 0) ||
      (activeFilter === "Starred" && d.starred);
    return matchesFilter;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredDiscussions.length / itemsPerPage);
  const paginatedDiscussions = filteredDiscussions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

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
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4">
                    {/* Using Link component for navigation */}
                    <Link href={handleDiscussionLink(discussion.id)} className="text-black font-medium">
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
                    </Link>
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

// This is the new default export for the page.tsx, wrapping the content in Suspense
export default function DiscussionsPageWrapper() {
  return (
    <Suspense fallback={<div>Loading discussions...</div>}>
      <DiscussionsContent />
    </Suspense>
  );
}
