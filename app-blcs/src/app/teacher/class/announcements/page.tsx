export const dynamic = "force-dynamic"

import { cookies } from "next/headers"
import AnnouncementsClient from "./AnnouncementsClient"

interface Announcement {
  ID: string
  METADATA: string
  pageId: string
  title: string
  content: string
  authorId: string
  authorName: string
  creationDate: string
  type: string
  priority: string
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getAnnouncementsData(classId: string): Promise<Announcement[]> {
  try {
    const response = await fetch(`${apiLink}/teacher/classes/${classId}/announcements`)
    if (!response.ok) {
      console.error(`Failed to fetch announcements: ${response.status}`)
      return []
    }

    const data = (await response.json()) as Announcement[]

    const transformedData: Announcement[] = data.map((item) => {
      const announcementId = item.METADATA?.split("::")[1] || Math.random().toString()

      return {
        ID: item.ID,
        METADATA: item.METADATA ?? "",
        pageId: announcementId,
        title: item.title ?? "Untitled",
        content: item.content ?? "",
        authorId: item.authorId,
        authorName: item.authorName,
        creationDate: item.creationDate ?? new Date().toISOString(),
        type: item.type,
        priority: (item.priority as "normal" | "important") ?? "normal",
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

  const announcements = await getAnnouncementsData(classId)

  return (
    <AnnouncementsClient
      initialAnnouncements={announcements}
    />
  )
}