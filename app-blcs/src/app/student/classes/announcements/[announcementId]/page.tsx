export const dynamic = "force-dynamic"

import AnnouncementDetailClient from "./AnnouncementDetailClient"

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

const apiLink = "http://localhost:3000"

async function getAnnouncementData(classId: string, announcementId: string): Promise<DynamicAnnouncementData | null> {
    try {
        const response = await fetch(`${apiLink}/student/classes/${classId}/announcements/${announcementId}`)
        if (!response.ok) {
            console.error(`Failed to fetch announcement: ${response.status}`)
            return null
        }
        const data = await response.json()
        
        return {
            ...data,
            id: announcementId,
            content: data.content || "",
            author: data.authorName || data.authorId || "Unknown"
        }
    } catch (error) {
        console.error("Error fetching announcement:", error)
        return null
    }
}

interface PageProps {
    params: Promise<{ announcementId: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function AnnouncementPage({ params, searchParams }: PageProps) {
    // Await both params and searchParams
    const { announcementId } = await params
    const resolvedSearchParams = await searchParams
    
    const classId = (resolvedSearchParams.classId as string) || "1"
    const className = (resolvedSearchParams.className as string) || "Unknown Class"
    const classCode = (resolvedSearchParams.classCode as string) || ""
    
    const announcement = await getAnnouncementData(classId, announcementId)
    
    return (
        <AnnouncementDetailClient 
            announcement={announcement}
            announcementId={announcementId}
            classId={classId}
            className={className}
            classCode={classCode}
        />
    )
}