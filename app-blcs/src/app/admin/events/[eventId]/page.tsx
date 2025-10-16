export const dynamic = "force-dynamic"

import EventEditClient from "./EventEditClient"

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

const apiLink = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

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
    console.log("Received event data:", data)
    
    return {
      eventId: data.eventId || `Event#${eventId}`,
      name: data.name || '',
      location: data.location || '',
      desc: data.desc || '',
      date: data.date || new Date().toISOString(),
      time: data.time || new Date().toISOString(),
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
    
    const data = await response.json()
    console.log("Received attendees data:", data)
    
    // Transform the data from your backend format
    const transformedData = data.map((item: any) => ({
      firstName: item.firstName || '',
      lastName: item.lastName || '',
      role: item.role || 'Staff - Other',
    }))
    
    return transformedData || []
  } catch (error) {
    console.error("Error fetching attendees:", error)
    return []
  }
}

export default async function EventEditPage({ 
  params 
}: { 
  params: { eventId: string } 
}) {
  const isEditMode = params.eventId !== 'create'
  
  let eventData: Event | null = null
  let attendeesData: Attendees[] = []
  
  if (isEditMode) {
    eventData = await getEventData(params.eventId)
    attendeesData = await getEventAttendees(params.eventId)
  }
  
  return (
    <EventEditClient 
      eventData={eventData} 
      attendeesData={attendeesData}
      isEditMode={isEditMode}
    />
  )
}