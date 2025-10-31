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
  content?: string | string[]
  authorId?: string
  authorName?: string
  creationDate?: string
  type?: string
  priority?: string
}

const apiLink = "http://localhost:3000"

async function getAllAnnouncementsData(): Promise<Announcement[]> {
  try {
    const response = await fetch(`${apiLink}/student/classes/announcements`)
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
        content: Array.isArray(item.content) ? item.content.join('\n') : (item.content ?? ""),
        author: item.authorName ?? item.authorId ?? "Unknown",
        date: item.creationDate ?? new Date().toISOString(),
        type: item.type,
        priority: item.priority === "Important" ? "important" : "normal",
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

export default async function AnnouncementsPage() {
  const announcements = await getAllAnnouncementsData()

  return (
    <AnnouncementsClient
      initialAnnouncements={announcements}
      classId="all"
      className="All Classes"
      classCode=""
    />
  )
}