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
            content: data.content || ""
        }
    } catch (error) {
        console.error("Error fetching announcement:", error)
        return null
    }
}

interface PageProps {
    params: Promise<{ announcementId: string }>
    searchParams: { [key: string]: string | string[] | undefined }
}

export default async function AnnouncementPage({ params, searchParams }: PageProps) {
    const resolvedParams = await params
    const { announcementId } = resolvedParams
    
    const classId = (searchParams.classId as string) || "1"
    const className = (searchParams.className as string) || "Unknown Class"
    const classCode = (searchParams.classCode as string) || ""
    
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