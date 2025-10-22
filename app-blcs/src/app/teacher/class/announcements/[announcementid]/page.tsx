export const dynamic = "force-dynamic"

import { cookies } from "next/headers"
import { ChevronLeftIcon, PencilIcon, PencilSquareIcon, TrashIcon, UserIcon } from "@heroicons/react/24/outline"
import PageHeader from "@/components/teacher/page/header"
import Link from "next/link"
import dayjs from "dayjs"
import { fetchAuthSession } from "@aws-amplify/auth"

interface DynamicAnnouncementData {
  ID: string
  METADATA: string
  id: string
  title: string
  content: string[]
  authorId: string
  authorName: string
  creationDate: string
  type?: string
  priority?: "" | "important"
}

interface PageProps {
    params: Promise<{ announcementid: string }>
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getAnnouncementData(classId: string, announcementId: string): Promise<DynamicAnnouncementData | null> {
    try {
        const response = await fetch(`${apiLink}/teacher/classes/${classId}/announcements/${announcementId}`)

        if (!response.ok) {
            return null
        }
        const data = await response.json()
        
        return {
            ...data,
            id: announcementId,
            content: data.content || ""
        }
    } catch (error) {
        return null
    }
}

async function getUser() {
    try {
        const cookieStore = await cookies();

        // Gets the user details from the Cognito Token stored in the cookies
        const response = await fetch(`${apiLink}/session/getUserDetails`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
                ContentType: "application/json"
            },
            credentials: "include"
        })

        const data = await response.json()

        return {
            username: `Teacher::${data.username}`,
            firstName: data.firstName,
            lastName: data.lastName
        }
    } 
    catch (error) {
        return null
    }
}

export default async function AnnouncementPage({ params }: PageProps) {
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''
    
    // Gets the current announcement and user
    const announcementId = (await params).announcementid
    const announcement = await getAnnouncementData(classId, announcementId)
    const currentUser = await getUser()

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
            <div className="flex-1 space-y-4 border border-gray-400 rounded-lg p-4">
                {/* Post header */}
                <div className="flex justify-between items-center gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-1 border-gray-300">
                            <UserIcon className="w-6 h-6 text-gray-600" />
                        </div>

                        <div>
                            <h3 className="text-md font-semibold text-black">{announcement.authorName || 'Unknown Author'}</h3>
                            <p className="text-gray-500 text-sm">Posted {dayjs.unix(parseInt(announcement.creationDate)).format("dddd, MMMM D, YYYY, hh:mmA") || 'Unknown date'}</p>
                            {announcement.type && (
                                <p className="text-gray-500 text-sm">Category: {announcement.type}</p>
                            )}
                        </div>
                    </div>

                    {
                        announcement.priority &&    
                        <div className="content-center px-4 py-1 border border-red-400 rounded-lg bg-red-300">
                            <p className="text-center text-sm">Important</p>
                        </div>
                    }
                </div>
                
                {/* Announcement content */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="text-gray-800 leading-relaxed space-y-4">
                        {announcement.content.map((item, index) => (
                            <p key={index}> {item} </p>
                        ))}
                    </div>
                </div>
            </div>

            {/* Edit/Delete Buttons */}
            {
                currentUser?.username == announcement.authorId
                ?
                <div className="flex justify-center gap-4">
                    <Link
                        href={`${announcementId}/edit`}
                        className="flex items-center gap-2 px-6 py-2 bg-transparent text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                        <PencilSquareIcon className="size-5"/>
                        Edit
                    </Link>

                    <Link
                        href={`${announcementId}/delete`}
                        className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                    >
                        <TrashIcon className="size-5"/>
                        Delete
                    </Link>
                </div>
                :
                null
            }
        </div>
    )
}