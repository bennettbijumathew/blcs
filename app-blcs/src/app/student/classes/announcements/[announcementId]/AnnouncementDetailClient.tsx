'use client'

import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline'
import { useRouter, useSearchParams } from 'next/navigation'
import QuickAccessSidebar from '@/components/student/quick-access/sidebar'
import dayjs from "dayjs"


interface DynamicAnnouncementData {
  ID: string
  METADATA: string
  id: string
  title: string
  content: string | string[]
  author: string
  date: string
  type?: string
  priority?: "normal" | "important"
}

interface AnnouncementDetailClientProps {
    announcement: DynamicAnnouncementData | null
    announcementId: string
    classId: string
    className: string
    classCode: string
}

export default function AnnouncementDetailClient({ 
    announcement, 
    announcementId,
    classId, 
    className, 
    classCode 
}: AnnouncementDetailClientProps) {
    const router = useRouter()
    const searchParams = useSearchParams()

    const handleBackToAnnouncements = (): void => {
        const readTimestamp = searchParams.get('readTimestamp')
        const timestampParam = readTimestamp ? `&readTimestamp=${readTimestamp}` : ''
        router.push(`/student/classes/announcements?readId=${announcementId}${timestampParam}&classId=${classId}&className=${encodeURIComponent(className)}&classCode=${encodeURIComponent(classCode)}`)
    }

    // Error state
    if (!announcement) {
        return (
            <div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
                <QuickAccessSidebar/>
                <div className="flex-1 border border-gray-400 rounded-lg p-6">
                    <div className="text-center">
                        <div className="text-red-500 mb-4">Announcement not found</div>
                        <div className="space-x-4">
                            <button 
                                onClick={handleBackToAnnouncements}
                                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                            >
                                Back to Announcements
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
            <QuickAccessSidebar/>
            
            <div className="flex-1 border border-gray-400 rounded-lg p-6">
                {/* Header */}
                <div className="mb-4 pb-4 border-b-2 border-gray-500 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="font-bold text-lg">{announcement.title}</h1>
                        {announcement.priority === "important" && (
                            <div className="content-center w-20 pl-2 pr-2 border border-red-400 rounded-sm bg-red-300">
                                <p className="text-center text-xs">Important</p>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={handleBackToAnnouncements}
                        className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                        <ChevronLeftIcon className="w-4 h-4" />
                        Back to Announcements
                    </button>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    {/* Post header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
                            <UserIcon className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-black">{announcement.author || 'Unknown Author'}</h3>
                            <p className="text-gray-500 text-sm">
                            Posted on{" "}
                            {announcement.date
                                ? dayjs.unix(Number(announcement.date)).format("DD/MM/YYYY")
                                : "Unknown date"}
                            </p>
                            {announcement.type && (
                                <p className="text-gray-500 text-xs">Category: {announcement.type}</p>
                            )}
                        </div>
                    </div>

                    {/* Announcement content */}
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <div className="text-gray-800 leading-relaxed space-y-4">
                            {typeof announcement.content === 'string' ? (
                                announcement.content.split('\n\n').map((paragraph: string, index: number) => (
                                    <p key={index}>{paragraph}</p>
                                ))
                            ) : Array.isArray(announcement.content) ? (
                                announcement.content.map((paragraph: string, index: number) => (
                                    <p key={index}>{paragraph}</p>
                                ))
                            ) : (
                                <p>No content available</p>
                            )}
                        </div>
                    </div>

                    {/* Optional metadata section */}
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-medium">Announcement ID:</span> {announcement.id}</p>
                            {announcement.type && (
                                <p><span className="font-medium">Category:</span> {announcement.type}</p>
                            )}
                            <p><span className="font-medium">Priority:</span> {announcement.priority || 'Normal'}</p>
                        </div>
                    </div>

                    {/* Optional action buttons */}
                    <div className="flex gap-4 mt-6">
                        <button className="px-4 py-2 border border-gray-300 text-black rounded-md hover:bg-gray-50 transition-colors">
                            Share
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-black rounded-md hover:bg-gray-50 transition-colors">
                            Print
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}