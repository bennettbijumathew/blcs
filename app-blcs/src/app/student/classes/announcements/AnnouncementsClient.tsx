'use client'

import { useState, useEffect } from "react"
import { MagnifyingGlassIcon, ChevronUpIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { useRouter, useSearchParams } from "next/navigation"
import QuickAccessSidebar from "@/components/student/quick-access/sidebar"
import dayjs from "dayjs"

interface Announcement {
    ID: string
    METADATA: string
    id: string
    title: string
    content?: string
    author: string
    date: string
    type?: string
    priority?: "normal" | "important"
    read: boolean
    lastReadTimestamp?: number
}

type FilterOption = "All" | "Important" | "Tasks" | "Assignments" | "Notices"

const filterOptions: FilterOption[] = ["All", "Important", "Tasks", "Assignments", "Notices"]

const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage)
}

const getPaginatedAnnouncements = (array: Announcement[], itemsPerPage: number, currentPage: number) => {
    if (itemsPerPage >= array.length) return array
    if (currentPage >= getPageAmount(array.length, itemsPerPage) || currentPage < 0) return []
    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage)
}

const formatDate = (dateValue: string): string => {
    if (!dateValue) return 'No date'
    const numericTimestamp = Number.parseInt(dateValue)
    return !isNaN(numericTimestamp)
        ? dayjs.unix(numericTimestamp).format("DD/MM/YYYY")
        : "Invalid Date"
}

interface AnnouncementsClientProps {
    initialAnnouncements: Announcement[]
    classId: string
    className: string
    classCode: string
}

export default function AnnouncementsClient({ 
    initialAnnouncements, 
    classId, 
    className, 
    classCode 
}: AnnouncementsClientProps) {
    const [searchTerm, setSearchTerm] = useState<string>("")
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All")
    const [currentPage, setCurrentPage] = useState<number>(0)
    const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements)
    
    const router = useRouter()
    const searchParams = useSearchParams()

    const itemsPerPage = 5

    //  Load read announcements from localStorage
    useEffect(() => {
        const savedReads = JSON.parse(localStorage.getItem("readAnnouncements") || "[]")
        setAnnouncements(prev =>
            prev.map(ann =>
                savedReads.includes(ann.id) ? { ...ann, read: true } : ann
            )
        )
    }, [])

    //  Handle marking an announcement as read via URL params
    useEffect(() => {
        const readIdParam = searchParams.get("readId")
        const readTimestampParam = searchParams.get("readTimestamp")

        if (readIdParam && readTimestampParam) {
            const timestamp = parseInt(readTimestampParam, 10)

            setAnnouncements(prev => {
                const updated = prev.map(ann => {
                    if (ann.id === readIdParam) {
                        return { ...ann, read: true, lastReadTimestamp: timestamp }
                    }
                    return ann
                })

                // Save to localStorage
                const savedReads = JSON.parse(localStorage.getItem("readAnnouncements") || "[]")
                if (!savedReads.includes(readIdParam)) {
                    localStorage.setItem("readAnnouncements", JSON.stringify([...savedReads, readIdParam]))
                }

                return updated
            })

            const newUrl = new URL(window.location.href)
            newUrl.searchParams.delete('readId')
            newUrl.searchParams.delete('readTimestamp')
            router.replace(newUrl.pathname + newUrl.search)
        }
    }, [searchParams, router])

    //  Filter logic
    const filteredAnnouncements: Announcement[] = announcements.filter((announcement: Announcement) => {
        const matchesSearch =
            announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (announcement.author && announcement.author.toLowerCase().includes(searchTerm.toLowerCase()))

        let matchesFilter = false
        if (activeFilter === "All") matchesFilter = true
        else if (activeFilter === "Important") matchesFilter = announcement.priority === "important"
        else matchesFilter = announcement.type === activeFilter

        return matchesSearch && matchesFilter
    })

    //  Event handlers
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

    //  Persist mark all as read
    const markAllAsRead = (): void => {
        setAnnouncements(prev => {
            const allIds = prev.map(a => a.id)
            localStorage.setItem("readAnnouncements", JSON.stringify(allIds))
            return prev.map(ann => ({ ...ann, read: true }))
        })
    }

    const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)

    const handleAnnouncementClick = (announcement: Announcement): void => {
        setSelectedAnnouncement(announcement)
        setAnnouncements(prev => prev.map(ann => 
            ann.id === announcement.id ? { ...ann, read: true } : ann
        ))
    }

    return (        
        <div className="flex-1 border border-gray-400 rounded-lg p-6">
            <div className="h-fit mb-4 pb-4 border-b-2 border-gray-500 flex items-center justify-between">
                <div>
                    <h1 className="font-bold text-lg">Announcements</h1>
                    {classCode && className && (
                        <p className="text-sm text-gray-600">{classCode} - {className}</p>
                    )}
                </div>
                <button
                    onClick={markAllAsRead}
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                    Mark all as Read
                </button>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-row items-end justify-center sm:justify-between lg:justify-between mb-6 gap-4">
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
                                    ? "bg-emerald-700 text-white hover:bg-green-700"
                                    : "text-black border border-gray-300 hover:bg-gray-50"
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
                                    Type
                                </th>
                                <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                                    Posted by:
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).length > 0 ? (
                                getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).map((announcement: Announcement) => (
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
                                                            ? "font-normal hover:underline"
                                                            : "font-semibold hover:underline"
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
                                        <td className="p-4 text-black">
                                            {announcement.date && !isNaN(parseInt(announcement.date)) 
                                                ? new Date(parseInt(announcement.date) * 1000).toLocaleDateString()
                                                : 'No date'
                                            }
                                        </td>
                                        <td className="p-4 text-black">{announcement.type || 'N/A'}</td>
                                        <td className="p-4 text-black">{announcement.author || 'Unknown'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-4 text-center text-gray-500">
                                        No announcements to display.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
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
                                Type
                            </th>
                            <th className="text-left p-4 font-medium text-black border-b border-gray-300">
                                Posted by:
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).length > 0 ? (
                            getPaginatedAnnouncements(filteredAnnouncements, itemsPerPage, currentPage).map((announcement: Announcement) => (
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
                                                        ? "font-normal hover:underline"
                                                        : "font-semibold hover:underline"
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
                                    <td className="p-4 text-black">{announcement.date || 'No date'}</td>
                                    <td className="p-4 text-black">{announcement.type || 'N/A'}</td>
                                    <td className="p-4 text-black">{announcement.author || 'Unknown'}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="p-4 text-center text-gray-500">
                                    No announcements to display.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 0}
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                </button>

                {getPageAmount(filteredAnnouncements.length, itemsPerPage) > 0
                    ? [...Array(getPageAmount(filteredAnnouncements.length, itemsPerPage)).keys()].map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 rounded-md transition-colors ${
                                currentPage === page
                                ? "bg-emerald-700 text-white hover:bg-green-700"
                                : "text-black border border-gray-300 hover:bg-gray-50"
                            }`}
                        >
                            {page + 1}
                        </button>
                    ))
                : null}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage + 1 >= getPageAmount(filteredAnnouncements.length, itemsPerPage) || getPageAmount(filteredAnnouncements.length, itemsPerPage) === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>

                {/* Announcement Detail Modal */}
                {selectedAnnouncement && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedAnnouncement(null)}>
                        <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-xl font-bold">{selectedAnnouncement.title}</h2>
                                    <div className="flex items-center gap-2 mt-2">
                                        {selectedAnnouncement.priority === "important" && (
                                            <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Important</span>
                                        )}
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">{selectedAnnouncement.type}</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setSelectedAnnouncement(null)}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ×
                                </button>
                            </div>
                            
                            <div className="mb-4">
                                <p className="text-gray-700 whitespace-pre-wrap">{selectedAnnouncement.content}</p>
                            </div>
                            
                            <div className="flex justify-between text-sm text-gray-500 border-t pt-4">
                                <span>By: {selectedAnnouncement.author}</span>
                                <span>
                                    {selectedAnnouncement.date && !isNaN(parseInt(selectedAnnouncement.date)) 
                                        ? new Date(parseInt(selectedAnnouncement.date) * 1000).toLocaleDateString()
                                        : 'No date'
                                    }
                                </span>
                            </div>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage + 1 >= getPageAmount(filteredAnnouncements.length, itemsPerPage) || getPageAmount(filteredAnnouncements.length, itemsPerPage) === 0}
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronRightIcon className="w-4 h-4" />
                </button>
            </div>
        
    )
}
