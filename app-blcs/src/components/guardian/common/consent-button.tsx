"use client"

import { useState } from "react"

interface ConsentButtonProps {
  eventId: string
  currentConsent: string
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? "";

export default function ConsentButton({ eventId, currentConsent }: ConsentButtonProps) {
  const [consent, setConsent] = useState(currentConsent)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isLocked, setIsLocked] = useState(currentConsent !== "Pending")

  const updateConsent = async (newConsent: string) => {
    if (isLocked) return // Prevent updates if locked

    setIsUpdating(true)
    try {
      const response = await fetch(`${apiLink}/guardian/events/${eventId}/consent`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          consent: newConsent,
          guardianId: "guardian1", // This should be dynamic based on logged-in guardian
        }),
      })

      if (response.ok) {
        setConsent(newConsent)
        setIsLocked(true)
      } else {
        console.error("Failed to update consent")
      }
    } catch (error) {
      console.error("Error updating consent:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const resetConsent = async () => {
    setIsUpdating(true)
    try {
      const response = await fetch(`${apiLink}/guardian/events/${eventId}/reset`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guardianId: "guardian1",
        }),
      })

      if (response.ok) {
        setConsent("Pending")
        setIsLocked(false)
      } else {
        console.error("Failed to reset consent")
      }
    } catch (error) {
      console.error("Error resetting consent:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={() => updateConsent("Yes")}
        disabled={isUpdating || isLocked}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          consent === "Yes"
            ? "bg-green-200 text-green-800 border border-green-300"
            : "bg-gray-100 text-gray-700 border border-gray-300 hover:bg-green-50"
        } ${isUpdating || isLocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      >
        Yes
      </button>
      <button
        onClick={() => updateConsent("No")}
        disabled={isUpdating || isLocked}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          consent === "No"
            ? "bg-red-200 text-red-800 border border-red-300"
            : "bg-gray-100 text-gray-700 border border-gray-300 hover:bg-red-50"
        } ${isUpdating || isLocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      >
        No
      </button>

      {isLocked && (
        <button
          onClick={resetConsent}
          disabled={isUpdating}
          className={`px-3 py-1 rounded-md text-sm font-medium bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-50 ${
            isUpdating ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          Reset
        </button>
      )}
    </div>
  )
}
