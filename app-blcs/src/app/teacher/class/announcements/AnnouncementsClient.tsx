'use client'

import { useState } from "react"
import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"
import PageHeader from "@/components/teacher/page/header"
import dayjs from "dayjs"
import Link from "next/link"

interface Announcement {
  ID: string
  METADATA: string
  pageId: string
  title: string
  content: string
  authorId: string
  authorName: string
  creationDate: string
  type: string
  priority: string
}

interface AnnouncementsClientProps {
    initialAnnouncements: Announcement[]
}

type FilterOption = "All" | "Not Read" | "Important" | "Tasks" | "Assignments" | "Notices"
const filterOptions: FilterOption[] = ["All", "Not Read", "Important", "Tasks", "Assignments", "Notices"]

// Calculates the total number of pages based on item amount and items per page.
const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage)
}

// Gets the announcements for the current page based on items per page.
const getPaginatedAnnouncements = (array: Announcement[], itemsPerPage: number, currentPage: number) => {
    if (itemsPerPage >= array.length) {
        return array
    }
    
    if (currentPage >= getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
        return []
    }
    
    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage)
}

export default function AnnouncementsClient(props: AnnouncementsClientProps) {
    const [searchTerm, setSearchTerm] = useState<string>("")
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All")
    const [currentPage, setCurrentPage] = useState<number>(0)
    const [announcements] = useState<Announcement[]>(props.initialAnnouncements)
    const [readAnnouncements, setReadAnnouncements] = useState<Set<string>>(new Set())
    const router = useRouter()
    const itemsPerPage = 5

    // This function filters based on search term and active filter
    const filteredAnnouncements: Announcement[] = announcements.filter((announcement: Announcement) => {
        // Checks if search matches items in the announcements list.
        const matchesSearch =
            announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            announcement.authorId.toLowerCase().includes(searchTerm.toLowerCase())

        let matchesFilter = false
        
        // Checks if the announcement matches the active filter
        if (activeFilter === "All") {
            matchesFilter = true
        } else if (activeFilter === "Not Read") {
            matchesFilter = !readAnnouncements.has(announcement.pageId)
        } else if (activeFilter === "Important") {
            matchesFilter = announcement.priority === "Important"
        } else {
            // For Notices, Tasks, Assignments - filter by type
            matchesFilter = announcement.type === activeFilter
        }

        return matchesSearch && matchesFilter
    })

    // Handlers for search, filter, and pagination.
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setSearchTerm(e.target.value)
        setCurrentPage(0)
    }

    const handleFilterChange = (filter: FilterOption): void => {
        setActiveFilter(filter)
        setCurrentPage(0)
    }

    const handlePageChange = (page: number): void => {
        const maxPages = getPageAmount(filteredAnnouncements.length, itemsPerPage)
        if (page < 0 || page >= maxPages) return
        setCurrentPage(page)
    }

    // Navigates to the specific announcement page and marks as read.
    const navigateToAnnouncement = (announcementId: string): void => {
        setReadAnnouncements(prev => new Set(prev).add(announcementId))
        router.push(`/teacher/class/announcements/${announcementId}`)
    }

    return (        
        <div className="flex-1 flex flex-col gap-y-3 sm:gap-y-4 lg:gap-y-5">
            <PageHeader title={"Announcements"}>
                <Link
                    href="/teacher/class/announcements/create"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <PlusIcon className="w-4 h-4" />
                    Create New Announcement
                </Link>
            </PageHeader>

            <div className="flex-1 flex flex-col gap-y-4 border border-gray-400 rounded-lg p-4">
                <div className="flex flex-col sm:flex-row lg:flex-row items-end justify-center sm:justify-between lg:justify-between gap-4">
                    <div className="flex-1 relative justify-end w-full sm:m-auto lg:m-auto">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search announcements..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
                        />
                    </div>

                    <div className="flex flex-1 gap-2 flex-grow flex-wrap justify-center sm:justify-end lg:justify-end">
                        {filterOptions.map((filter: FilterOption) => (
                            <button
                                key={filter}
                                onClick={() => handleFilterChange(filter)}
                                className={`px-4 py-2 rounded-md transition-colors ${
                                    activeFilter === filter
                                    ? 
                                    "bg-emerald-700 text-white hover:bg-green-700"
                                    : 
                                    "text-black border border-gray-300 hover:bg-gray-50 cursor-pointer"
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
                    <table className="w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left p-4 font-medium text-black border-b border-gray-300 w-2/6">
                                    Announcement Title
                                </th>

                                <th className="text-left p-4 font-medium text-black border-b border-gray-300 w-2/6">
                                    <div className="flex items-center gap-2">
                                        Date
                                    </div>
                                </th>

                                <th className="text-left p-4 font-medium text-black border-b border-gray-300 w-1/6">
                                    Type
                                </th>

                                <th className="text-left p-4 font-medium text-black border-b border-gray-300 w-1/6">
                                    Posted by:
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).length > 0 
                                ?
                                // If there are announcements to show, map through them and show them 
                                getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).map((announcement, index) => (
                                    <tr
                                        key={index}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                                        onClick={() => navigateToAnnouncement(announcement.pageId)}
                                    >
                                        <td className="p-4 text-black">
                                            <div className="flex items-center gap-2">
                                                <span className={readAnnouncements.has(announcement.pageId) ? "" : "font-semibold"}>
                                                    {announcement.title}
                                                </span>
                                                
                                                {!readAnnouncements.has(announcement.pageId) && (
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                )}
                                                
                                                {announcement.priority === "Important" && (
                                                    <div className="content-center w-20 pl-2 pr-2 py-0.5 border border-red-400 rounded-sm bg-red-300">
                                                        <p className="text-center text-xs">Important</p>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-4 text-black">{dayjs.unix(parseInt(announcement.creationDate)).format("dddd, MMMM D, YYYY, hh:mmA") || 'No date'}</td>
                                        <td className="p-4 text-black">{announcement.type || 'N/A'}</td>
                                        <td className="p-4 text-black">{announcement.authorName}</td>
                                    </tr>
                                ))
                                : 
                                // If there are no announcements to show, show a message. 
                                <tr>
                                    <td colSpan={4} className="p-4 text-center text-gray-500">
                                        No announcements to display.
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex items-center justify-center gap-3">
                {/* This button makes the user go to the previous page */}
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 0}
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                </button>

                {/* Prints a list of pages that are avaliable for the user */}
                {getPageAmount(filteredAnnouncements.length, itemsPerPage) > 0
                    ? [...Array(getPageAmount(filteredAnnouncements.length, itemsPerPage)).keys()].map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 rounded-md transition-colors ${
                                currentPage === page
                                ? "bg-emerald-700 text-white hover:bg-green-700"
                                : "text-black border border-gray-300 hover:bg-gray-50 cursor-pointer"
                            }`}
                        >
                            {page + 1}
                        </button>
                    ))
                : null}

                {/* This button makes the user go to the next page */}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage + 1 >= getPageAmount(filteredAnnouncements.length, itemsPerPage) || getPageAmount(filteredAnnouncements.length, itemsPerPage) === 0}
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronRightIcon className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}