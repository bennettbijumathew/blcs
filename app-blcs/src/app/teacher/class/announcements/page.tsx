// --- Interfaces ---
export interface AnnouncementContent {
  id: string
  title: string
  author: string
  datePosted: string
  content: string[]
  type: "Important" | "Tasks" | "Assignments" | "Notices"
  priority: "normal" | "important"
  timestamp: number
  read: boolean // Add read status
}

// --- Helper Functions ---
export const formatTimestampToLocal = (timestamp: number): string => {
  try {
    const date = new Date(timestamp)
    return date.toLocaleString("en-AU", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  } catch (e) {
    console.error("Error formatting timestamp:", timestamp, e)
    return "N/A"
  }
}

// --- Dynamic Announcement Storage ---
let dynamicAnnouncements: { [key: string]: AnnouncementContent } = {}
let hasBeenInitialized = false

// Load announcements from localStorage if available
const loadAnnouncementsFromStorage = () => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("teacherAnnouncements")
    const initialized = localStorage.getItem("announcementsInitialized")

    if (stored) {
      try {
        dynamicAnnouncements = JSON.parse(stored)
      } catch (e) {
        console.error("Error parsing stored announcements:", e)
      }
    }

    hasBeenInitialized = initialized === "true"
  }
}

// Save announcements to localStorage
const saveAnnouncementsToStorage = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("teacherAnnouncements", JSON.stringify(dynamicAnnouncements))
    localStorage.setItem("announcementsInitialized", "true")
  }
}

// Initialize with default announcements only on first load
const initializeDefaultAnnouncements = () => {
  loadAnnouncementsFromStorage()

  if (!hasBeenInitialized) {
    dynamicAnnouncements = {
      "1": {
        id: "1",
        title: "Prayer",
        author: "Kevin Knowles",
        datePosted: "Monday, 7 April 2025",
        content: [
          "Heavenly Father, we come before You with humble hearts and open minds. Thank You for the gift of this day, for Your endless mercy and unending love. Guide us in our actions, fill us with compassion, and grant us wisdom to walk in Your light.",
          "May Your peace reign in our hearts and in the world around us. Strengthen us to serve others with kindness and grace. We trust in Your divine plan and seek Your presence in all that we do. Amen.",
        ],
        type: "Notices",
        priority: "normal",
        timestamp: new Date("2025-04-07T09:00:00").getTime(),
        read: false, // Add this
      },
      "2": {
        id: "2",
        title: "Chess Club Meet!",
        author: "Zach Edey",
        datePosted: "Monday, 7 April 2025",
        content: [
          "Attention all chess enthusiasts! Join us this Wednesday at 5 PM in the main hall for our weekly Chess Club meeting. Whether you're a beginner or a seasoned player, everyone is welcome to participate.",
          "Bring your best strategies, and let's enjoy an evening of exciting matches and learning. Don't forget to bring your chess set if you have one! Looking forward to seeing you all there.",
        ],
        type: "Notices",
        priority: "normal",
        timestamp: new Date("2025-04-07T10:00:00").getTime(),
        read: false, // Add this
      },
      "3": {
        id: "3",
        title: "Parent Teacher Conference",
        author: "Clark Kent",
        datePosted: "Thursday, 10 April 2025",
        content: [
          "Dear Parents and Teachers,",
          "We are pleased to announce our upcoming Parent Teacher Conference scheduled for next month. This is an excellent opportunity for parents to meet with teachers and discuss their child's progress, achievements, and areas for improvement.",
          "Please mark your calendars and we will send out individual appointment times soon.",
        ],
        type: "Important",
        priority: "important",
        timestamp: new Date("2025-04-10T08:00:00").getTime(),
        read: false, // Add this
      },
      "4": {
        id: "4",
        title: "Math Assignment Due",
        author: "John Smith",
        datePosted: "Tuesday, 15 April 2025",
        content: [
          "Reminder: The Math Assignment covering chapters 5-7 is due this Friday, April 18th.",
          "Please ensure all work is shown clearly and submitted before 3:00 PM. Late submissions will result in grade deductions.",
          "If you have any questions, please see me during office hours or send an email.",
        ],
        type: "Assignments",
        priority: "important",
        timestamp: new Date("2025-04-15T09:00:00").getTime(),
        read: false, // Add this
      },
    }

    hasBeenInitialized = true
    saveAnnouncementsToStorage()
  }
}

// --- CRUD Operations ---
export const createAnnouncement = (
  title: string,
  content: string,
  type: "Important" | "Tasks" | "Assignments" | "Notices",
  priority: "normal" | "important" = "normal",
  author = "Kevin Knowles",
): string => {
  initializeDefaultAnnouncements()

  const id = `announcement-${Date.now()}`
  const now = Date.now()

  const newAnnouncement: AnnouncementContent = {
    id,
    title,
    author,
    datePosted: formatTimestampToLocal(now),
    content: content.split("\n\n").filter((p) => p.trim()),
    type,
    priority,
    timestamp: now,
    read: false, // Add this
  }

  dynamicAnnouncements[id] = newAnnouncement
  saveAnnouncementsToStorage()
  return id
}

export const deleteAnnouncement = (announcementId: string): boolean => {
  initializeDefaultAnnouncements()

  if (dynamicAnnouncements[announcementId]) {
    delete dynamicAnnouncements[announcementId]
    saveAnnouncementsToStorage()
    return true
  }
  return false
}

export const updateAnnouncement = (
  announcementId: string,
  title: string,
  content: string,
  type: "Important" | "Tasks" | "Assignments" | "Notices",
  priority: "normal" | "important",
): boolean => {
  initializeDefaultAnnouncements()

  if (dynamicAnnouncements[announcementId]) {
    dynamicAnnouncements[announcementId].title = title
    dynamicAnnouncements[announcementId].content = content.split("\n\n").filter((p) => p.trim())
    dynamicAnnouncements[announcementId].type = type
    dynamicAnnouncements[announcementId].priority = priority
    saveAnnouncementsToStorage()
    return true
  }
  return false
}

export const getAllAnnouncementIds = (): string[] => {
  initializeDefaultAnnouncements()
  return Object.keys(dynamicAnnouncements)
}

// --- Centralized Announcement Data Function ---
export function getAnnouncementContent(announcementId: string): AnnouncementContent | null {
  initializeDefaultAnnouncements()
  return dynamicAnnouncements[announcementId] || null
}

// --- Function to get all announcements for the list page ---
export function getAllAnnouncements(): AnnouncementContent[] {
  initializeDefaultAnnouncements()

  const allAnnouncements: AnnouncementContent[] = Object.values(dynamicAnnouncements)

  // Sort by most recent first
  return allAnnouncements.sort((a, b) => b.timestamp - a.timestamp)
}

export const markAnnouncementAsRead = (announcementId: string): boolean => {
  initializeDefaultAnnouncements()

  if (dynamicAnnouncements[announcementId]) {
    dynamicAnnouncements[announcementId].read = true
    saveAnnouncementsToStorage()
    return true
  }
  return false
}

export const markAllAnnouncementsAsRead = (): boolean => {
  initializeDefaultAnnouncements()

  Object.keys(dynamicAnnouncements).forEach((id) => {
    dynamicAnnouncements[id].read = true
  })
  saveAnnouncementsToStorage()
  return true
}

export const getUnreadAnnouncementsCount = (): number => {
  initializeDefaultAnnouncements()
  return Object.values(dynamicAnnouncements).filter((announcement) => !announcement.read).length
}

// --- Reset function for development/testing ---
export const resetAnnouncementsToDefault = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("teacherAnnouncements")
    localStorage.removeItem("announcementsInitialized")
    hasBeenInitialized = false
    dynamicAnnouncements = {}
    initializeDefaultAnnouncements()
  }
}


