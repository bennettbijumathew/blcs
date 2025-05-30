"use client"

import { useState, useEffect, JSX } from "react"
import { ChevronLeftIcon, UserIcon } from "@heroicons/react/24/outline"
import { useRouter, useSearchParams } from "next/navigation"

interface PrayerData {
  id: number
  title: string
  content: string[]
  author: string
  date: string
  read: boolean
}

const prayerData: PrayerData = {
  id: 1,
  title: "Prayer",
  content: [
    "Heavenly Father, we come before You with humble hearts and open minds. Thank You for the gift of this day, for Your endless mercy and unending love. Guide us in our actions, fill us with compassion, and grant us wisdom to walk in Your light. May Your peace reign in our hearts and in the world around us. Strengthen us to serve others with kindness and grace. We trust in Your divine plan and seek Your presence in all that we do. Amen.",
  ],
  author: "Kevin Knowles",
  date: "Monday, 7 April 2025",
  read: false,
}

export default function Prayer(): JSX.Element {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [prayer, setPrayer] = useState<PrayerData>(prayerData)

  const handleBackToAnnouncements = (): void => {
    // Push to announcements with a query param indicating prayer was read
    router.push("/student/classes/announcements?readPrayer=true")
  }

  const markAsRead = (): void => {
    setPrayer((prev) => ({ ...prev, read: true }))
  }

  // Mark as read when component loads
  useEffect(() => {
    markAsRead()
  }, [])

  return (
    <div className="p-6">
      {/* Header with title and back button */}
      <div className="h-fit mb-4 pb-2 border-b-2 border-gray-500 flex items-center justify-between">
        <h1 className="font-bold text-lg">Prayer</h1>
        <button
          onClick={handleBackToAnnouncements}
          className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Announcements
        </button>
      </div>

      {/* Prayer Content */}
      <div className="space-y-4">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{prayer.author}</h3>
            <p className="text-gray-500 text-sm">Posted {prayer.date}</p>
          </div>
        </div>

        {/* Prayer Text Content */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {prayer.content.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-6">
        </div>
      </div>
    </div>
  )
}
