'use client'

import { useState, useEffect, Suspense } from "react"
import { MagnifyingGlassIcon, ChevronUpIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { useRouter, useSearchParams } from "next/navigation"
import QuickAccessSidebar from "@/components/student/quick-access/sidebar"

interface Announcement {
    id: number
    title: string
    date: string // Keep original date format for display
    author: string
    type: string
    priority: "normal" | "important"
    read: boolean
    lastReadTimestamp?: number; // Added to track when it was read for URL param
}

type FilterOption = "All" | "Important" | "Tasks" | "Assignments" | "Notices"

const initialAnnouncements: Announcement[] = [
    {
        id: 1,
        title: "Prayer",
        date: "Monday, 7 April 2025",
        author: "Kevin Knowles",
        type: "Notices",
        priority: "normal",
        read: false,
    },
    {
        id: 2,
        title: "Chess Club Meet!",
        date: "Monday, 7 April 2025",
        author: "Zach Edey",
        type: "Notices",
        priority: "normal",
        read: false,
    },
    {
        id: 3,
        title: "Canteen Special!",
        date: "Tuesday, 8 April 2025",
        author: "Joseph Dane",
        type: "Notices",
        priority: "important",
        read: false,
    },
    {
        id: 4,
        title: "Dance Practice on Friday",
        date: "Thursday, 10 April 2025",
        author: "Lorry Gaine",
        type: "Tasks",
        priority: "normal",
        read: true,
    },
    {
        id: 5,
        title: "Parent Teacher Conference",
        date: "Thursday, 10 April 2025",
        author: "Clark Kent",
        type: "Important",
        priority: "important",
        read: false,
    },
    {
        id: 6,
        title: "School Holiday Dates",
        date: "Friday, 11 April 2025",
        author: "Bruce Wayne",
        type: "Notices",
        priority: "important",
        read: false,
    },
    {
        id: 7,
        title: "Basketball Team",
        date: "Saturday, 12 April 2025",
        author: "Markelle Fultz",
        type: "Notices",
        priority: "normal",
        read: true,
    },
    {
        id: 8,
        title: "Dance",
        date: "Sunday, 13 April 2025",
        author: "Maria Lane",
        type: "Tasks",
        priority: "normal",
        read: false,
    },
    {
        id: 9,
        title: "Casting for the 'The New Dawn' play",
        date: "Monday, 14 April 2025",
        author: "Sandra Mathew",
        type: "Tasks",
        priority: "normal",
        read: false,
    },
    {
        id: 10,
        title: "Math Assignment Due",
        date: "Tuesday, 15 April 2025",
        author: "John Smith",
        type: "Assignments",
        priority: "important",
        read: false,
    },
];

const filterOptions: FilterOption[] = ["All", "Important", "Tasks", "Assignments", "Notices"];

// Define a separate component that uses useSearchParams
function AnnouncementsContent() {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
    const [currentPage, setCurrentPage] = useState<number>(1);

    const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const readIdParam = searchParams.get("readId");
        const readTimestampParam = searchParams.get("readTimestamp");

        if (readIdParam && readTimestampParam) {
            const idToMark = parseInt(readIdParam, 10);
            const timestamp = parseInt(readTimestampParam, 10);

            setAnnouncements(prev => {
                return prev.map(ann => {
                    if (ann.id === idToMark && !ann.read) {
                        return { ...ann, read: true, lastReadTimestamp: timestamp };
                    }
                    return ann;
                });
            });
            // Clear the URL parameters after processing them
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.delete('readId');
            newUrl.searchParams.delete('readTimestamp');
            router.replace(newUrl.pathname + newUrl.search);
        }
    }, [searchParams, router]);

    const itemsPerPage = 5;

    const filteredAnnouncements: Announcement[] = announcements.filter((announcement: Announcement) => {
        const matchesSearch =
            announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            announcement.author.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter =
            activeFilter === "All" ||
            (activeFilter === "Important" && announcement.priority === "important") ||
            (activeFilter !== "Important" && announcement.type === activeFilter);

        return matchesSearch && matchesFilter;
    });

    const totalPages = Math.ceil(filteredAnnouncements.length / itemsPerPage);

    const paginatedAnnouncements = filteredAnnouncements.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (filter: FilterOption): void => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number): void => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    const markAllAsRead = (): void => {
        setAnnouncements(prev => prev.map(ann => ({ ...ann, read: true })));
    };

    const handleAnnouncementClick = (announcement: Announcement): void => {
        router.push(`/student/classes/announcements/${announcement.id}?readTimestamp=${Date.now()}`);
    };

    return (
		<div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
            <QuickAccessSidebar/>
        
            <div className="flex-1 border border-gray-400 rounded-lg p-6">
                {/* Header */}
                <div className="h-fit mb-4 pb-4 border-b-2 border-gray-500 flex items-center justify-between">
                    <h1 className="font-bold text-lg">Announcements</h1>
                    <button
                        onClick={markAllAsRead}
                        className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                        Mark all as Read
                    </button>
                </div>

                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row lg:flex-row items-end justify-center sm:justify-between lg:justify-between mb-6 gap-4">
                    <div className="flex-1 relative justify-end w-full sm:m-auto lg:m-auto">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search...."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
                        />
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex flex-1 gap-2 flex-grow flex-wrap justify-center sm:justify-end lg:justify-end">
                        {filterOptions.map((filter: FilterOption) => (
                            <button
                                key={filter}
                                onClick={() => handleFilterChange(filter)}
                                className={`px-4 py-2 rounded-md transition-colors ${
                                    activeFilter === filter
                                        ? "bg-emerald-700 text-white hover:bg-green-700"
                                        : "text-black border border-gray-300 hover:bg-gray-50"
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Announcements Table */}
                <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
                    <table className="w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                                    Announcement Title
                                </th>
                                <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                                    <div className="flex items-center gap-2">
                                        Date
                                        <ChevronUpIcon className="w-4 h-4" />
                                    </div>
                                </th>
                                <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                                    Posted by:
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedAnnouncements.length > 0 ? (
                                paginatedAnnouncements.map((announcement: Announcement) => (
                                    <tr
                                        key={announcement.id}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                                        onClick={() => handleAnnouncementClick(announcement)}
                                    >
                                        <td className="p-4 text-black font-semibold">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={
                                                        announcement.read
                                                            ? "font-normal"
                                                            : "font-semibold"
                                                    }
                                                >
                                                    {announcement.title}
                                                </span>
                                                {announcement.priority === "important" && (
                                                    <div className="content-center w-20 pl-2 pr-2 border border-red-400 rounded-sm bg-red-300">
                                                        <p className="text-center text-xs">Important</p>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-4 text-black">{announcement.date}</td>
                                        <td className="p-4 text-black">{announcement.author}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="p-4 text-center text-gray-500">
                                        No announcements to display.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-6">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeftIcon className="w-4 h-4" />
                    </button>

                    {totalPages > 0
                        ? Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`px-4 py-2 rounded-md transition-colors ${
                                    currentPage === page
                                    ? "bg-emerald-700 text-white hover:bg-green-700"
                                    : "text-black border border-gray-300 hover:bg-gray-50"
                                }`
                            }>
                                {page}
                            </button>
                        ))
                    : null}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages || totalPages === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

// Wrap the client component in a Suspense boundary
export default function AnnouncementsPageWrapper() {
    return (
        <Suspense fallback={<div>Loading announcements...</div>}>
            <AnnouncementsContent />
        </Suspense>
    );
}
