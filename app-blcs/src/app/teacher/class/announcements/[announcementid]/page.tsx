export const dynamic = "force-dynamic"

import { cookies } from "next/headers"
import { ChevronLeftIcon, PencilIcon, TrashIcon, UserIcon } from "@heroicons/react/24/outline"
import PageHeader from "@/components/teacher/page/header"
import Link from "next/link"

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

interface PageProps {
    params: Promise<{ announcementid: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getAnnouncementData(classId: string, announcementId: string): Promise<DynamicAnnouncementData | null> {
    try {
        const response = await fetch(`${apiLink}/teacher/classes/${classId}/announcements/${announcementId}`)

        if (!response.ok) {
            console.error(`Failed to fetch announcement: ${response.status}`)
            return null
        }
        const data = await response.json()
        
        return {
            ...data,
            id: announcementId,
            content: data.content || ""
        }
    } catch (error) {
        console.error("Error fetching announcement:", error)
        return null
    }
}

export default async function AnnouncementPage({ params }: PageProps) {
    const announcementId = (await params).announcementid
    
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''
    
    const announcement = await getAnnouncementData(classId, announcementId)

    // Error state
    if (!announcement) {
        return (
            <div className="flex-1 border border-gray-400 rounded-lg p-6">
                <div className="text-center">
                    <div className="text-red-500 mb-4">Announcement not found</div>
                    <div className="space-x-4">
                        <Link
                            href="/teacher/class/announcements"
                            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                        >
                            Back to Announcements
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (            
        <div className="flex-1 flex flex-col gap-y-3 sm:gap-y-4 lg:gap-y-5">
            <PageHeader title={announcement.title}>
                <Link
                    href="/teacher/class/announcements"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcements
                </Link>
            </PageHeader>

            {/* Content */}
            <div className="flex-1 space-y-4 border border-gray-400 rounded-lg p-6">
                {/* Post header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
                        <UserIcon className="w-6 h-6 text-gray-600" />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-black">{announcement.author || 'Unknown Author'}</h3>
                        <p className="text-gray-500 text-sm">Posted {announcement.date || 'Unknown date'}</p>
                        {announcement.type && (
                            <p className="text-gray-500 text-sm">Category: {announcement.type}</p>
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
            </div>

            {/* Edit/Delete Buttons */}
            <div className="flex justify-center gap-4">
                <button
                    // onClick={handleEdit}
                    className="flex items-center gap-2 px-6 py-2 bg-transparent text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                    <PencilIcon className="h-4 w-4" />
                    Edit
                </button>
                <button
                    // onClick={handleDelete}
                    className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                >
                    <TrashIcon className="h-4 w-4" />
                    Delete
                </button>
            </div>
        </div>
    )
}