export const dynamic = "force-dynamic"

import { cookies } from "next/headers"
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

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? "";

async function getClassAnnouncementsData(classId: string): Promise<Announcement[]> {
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

export default async function AnnouncementsPage() {
  // Gets the class id from the cookies
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''
  const announcements = await getClassAnnouncementsData(classId)

  return (
    <AnnouncementsClient
      initialAnnouncements={announcements}
      classId="all"
      className="All Classes"
      classCode=""
    />
  )
}