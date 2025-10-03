export const dynamic = "force-dynamic"

import AnnouncementsClient from "./AnnouncementsClient"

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

const apiLink = "http://localhost:3000"

async function getAnnouncementsData(classId: string): Promise<Announcement[]> {
    try {
        const response = await fetch(`${apiLink}/student/classes/${classId}/announcements`)
        if (!response.ok) {
            console.error(`Failed to fetch announcements: ${response.status}`)
            return []
        }
        const data = await response.json()
        
        // Transform DynamoDB data - map field names correctly
        const transformedData = data.map((item: any) => {
            const announcementId = item.METADATA?.split("::")[1] || Math.random().toString()
            
            return {
                ID: item.ID,
                METADATA: item.METADATA,
                id: announcementId,
                title: item.title,
                content: item.content,
                author: item.authorId, // Map authorId to author
                date: item.creationDate, // Map creationDate to date
                type: item.type,
                priority: item.priority || "normal",
                read: false // Initialize as unread
            }
        })
        
        return transformedData || []
    } catch (error) {
        console.error("Error fetching announcements:", error)
        return []
    }
}

interface PageProps {
    searchParams: { [key: string]: string | string[] | undefined }
}

export default async function AnnouncementsPage({ searchParams }: PageProps) {
    const classId = (searchParams.classId as string) || "1"
    const className = (searchParams.className as string) || "Unknown Class"
    const classCode = (searchParams.classCode as string) || ""
    
    const announcements = await getAnnouncementsData(classId)
    
    return (
        <AnnouncementsClient 
            initialAnnouncements={announcements}
            classId={classId}
            className={className}
            classCode={classCode}
        />
    )
}