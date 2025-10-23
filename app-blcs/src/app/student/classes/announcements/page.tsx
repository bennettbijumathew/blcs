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

//Type for the raw API response item
interface RawAnnouncement {
  ID: string
  METADATA?: string
  title?: string
  content?: string
  authorName?: string
  creationDate?: string
  type?: string
  priority?: string
}

const apiLink = "http://localhost:3000"

async function getAnnouncementsData(classId: string): Promise<Announcement[]> {
  try {
    const response = await fetch(`${apiLink}/student/classes/${classId}/announcements`)
    if (!response.ok) {
      console.error(`Failed to fetch announcements: ${response.status}`)
      return []
    }

    const data = (await response.json()) as RawAnnouncement[]

    const transformedData: Announcement[] = data.map((item) => {
      const announcementId = item.METADATA?.split("::")[1] || Math.random().toString()

      return {
        ID: item.ID,
        METADATA: item.METADATA ?? "",
        id: announcementId,
        title: item.title ?? "Untitled",
        content: item.content ?? "",
        author: item.authorName ?? "Unknown",
        date: item.creationDate ?? new Date().toISOString(),
        type: item.type,
        priority: (item.priority as "normal" | "important") ?? "normal",
        read: false,
      }
    })

    return transformedData
  } catch (error) {
    console.error("Error fetching announcements:", error)
    return []
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function AnnouncementsPage({ searchParams }: PageProps) {
  // Await searchParams
  const resolvedSearchParams = await searchParams
  
  const classId = (resolvedSearchParams.classId as string) || "1"
  const className = (resolvedSearchParams.className as string) || "Unknown Class"
  const classCode = (resolvedSearchParams.classCode as string) || ""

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