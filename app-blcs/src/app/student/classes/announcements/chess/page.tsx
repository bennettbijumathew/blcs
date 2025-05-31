// chess.tsx
"use client"

import { useState, useEffect, JSX } from "react"
import { ChevronLeftIcon, UserIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"

interface ChessEventData {
  id: number
  title: string
  content: string[]
  author: string
  date: string
  read: boolean
}

const chessEventData: ChessEventData = {
  id: 2,
  title: "Chess Club Meet!",
  content: [
    "Attention all chess enthusiasts! Join us this Wednesday at 5 PM in the main hall for our weekly Chess Club meeting. Whether you're a beginner or a seasoned player, everyone is welcome to participate. Bring your best strategies, and let's enjoy an evening of exciting matches and learning. Don't forget to bring your chess set if you have one! Looking forward to seeing you all there. Check out the tournament brackets and more details on our club page.",
  ],
  author: "Zach Edey",
  date: "Monday, 7 April 2025",
  read: false,
}

export default function ChessEvent(): JSX.Element {
  const router = useRouter()

  const [event, setEvent] = useState<ChessEventData>(chessEventData)

  const handleBackToAnnouncements = (): void => {
    // Navigate back with query param indicating the event was read
    router.push("/student/classes/announcements?readChess=true")
  }

  const markAsRead = (): void => {
    setEvent((prev) => ({ ...prev, read: true }))
  }

  // Mark as read when component loads
  useEffect(() => {
    markAsRead()
  }, [])

  return (
    <div className="p-6">
      {/* Header with title and back button */}
      <div className="h-fit mb-4 pb-2 border-b-2 border-gray-500 flex items-center justify-between">
        <h1 className="font-bold text-lg">{event.title}</h1>
        <button
          onClick={handleBackToAnnouncements}
          className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Announcements
        </button>
      </div>

      {/* Event Content */}
      <div className="space-y-4">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{event.author}</h3>
            <p className="text-gray-500 text-sm">Posted {event.date}</p>
          </div>
        </div>

        {/* Event Text Content */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {event.content.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
