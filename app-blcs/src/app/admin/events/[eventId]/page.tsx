export const dynamic = "force-dynamic"

import AdminSidebar from "@/components/admin/sidebar";
import EventEditClient from "./EventEditClient"
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

interface Attendees {
  firstName: string;
  lastName: string;
  role: "Teacher" | "Caregiver" | "Staff - Other";
}

interface Event {
  eventId: string;
  name: string;
  location: string;
  desc: string;
  date: string;
  time: string;
}

interface PageProps {
  params: Promise<{ eventId: string }>;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? "";

async function getEventData(eventId: string): Promise<Event | null> {
  try {
    const response = await fetch(`${apiLink}/admin/events/${eventId}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch event: ${response.status}`)
      return null
    }
    
    const data = await response.json()

    return {
      eventId: data.ID || '',
      name: data.title || '',
      location: data.location || '',
      desc: data.description || '',
      date: data.startDate || new Date().toISOString(),
      time: data.startDate || new Date().toISOString(),
    }
  } catch (error) {
    console.error("Error fetching event:", error)
    return null
  }
} 

async function getEventAttendees(eventId: string): Promise<Attendees[]> {
  try {
    const response = await fetch(`${apiLink}/admin/events/${eventId}/attendees`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch attendees: ${response.status}`)
      return []
    }
    
    const data: Partial<Attendees>[] = await response.json();
    console.log("Received attendees data:", data);

    // Transform the data from your backend format
    const transformedData: Attendees[] = data.map((item) => ({
      firstName: item.firstName ?? '',
      lastName: item.lastName ?? '',
      role: item.role ?? 'Staff - Other',
    }));
    
    return transformedData || []
  } catch (error) {
    console.error("Error fetching attendees:", error)
    return []
  }
}

export default async function EventEditPage({ params }: PageProps) {
  // Await params to get the actual values
  const { eventId } = await params;
  
  const isEditMode = eventId !== "create"

  let eventData: Event | null = null
  let attendeesData: Attendees[] = []

  if (isEditMode) {
    eventData = await getEventData(eventId)
    attendeesData = await getEventAttendees(eventId)

    if (eventData == null) {
      return (
        <div className="flex min-h-screen bg-gray-100">
          <AdminSidebar />
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Welcome, John</h1>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-700 font-medium">John Smith</span>
                  <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="text-white px-6 py-6" style={{backgroundColor: '#fb2c36'}}>
              <h2 className="text-3xl font-bold">
                {isEditMode ? "Edit Event" : "Create New Event"}
              </h2>
            </div>

            <div className="p-6">
              <div className="flex justify-between bg-white rounded-lg border border-gray-300 p-6">
                <div className="flex items-center gap-x-4">
                  <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />

                  <div> 
                    <h2 className="font-semibold"> Cannot find event </h2>
                    <p> The events does not exist </p>
                  </div>
                </div>

                <Link 
                  href="/admin/events"
                  className="bg-white flex items-center text-black border border-gray-300 cursor-pointer px-6 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  Back to Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      )
    }
  }

  return (
    <EventEditClient
      eventData={eventData}
      attendeesData={attendeesData}
      isEditMode={isEditMode}
    />
  )
}