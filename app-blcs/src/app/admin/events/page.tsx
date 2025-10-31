export const dynamic = "force-dynamic";

import EventsClient from "./EventClient";

interface Event {
  eventId: string;
  date: string;
  time: string;
  name: string;
  location: string;
  desc: string;
  viewPermissions: string[];
}

interface DynamoDBEvent {
  ID: string;
  METADATA: string;
  title?: string;
  startDate?: string;
  location?: string;
  description?: string;
  consentGiven?: boolean;
  endDate?: string;
  eventRole?: string;
  userId?: string;
  viewers?: string[];
}

const apiLink = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

async function getEventsData(): Promise<Event[]> {
  try {
    const response = await fetch(`${apiLink}/admin/events`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch events: ${response.status}`);
      return [];
    }

    const data: DynamoDBEvent[] = await response.json();
    console.log("Received events data:", data);

    // Transform DynamoDB data to match EventsClient interface
    const transformedData: Event[] = data.map((item, index) => ({
      eventId: `${item.ID || item.METADATA || "unknown"}-${index}`,
      name: item.title || "Untitled Event",
      date: item.startDate || new Date().toISOString(),
      time: item.startDate || new Date().toISOString(),
      location: item.location || "TBD",
      desc: item.description || "",
      viewPermissions: item.viewers || [],
    }));

    if (process.env.NODE_ENV === "development") {
      const ids = transformedData.map((e) => e.eventId);
      const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
      if (duplicates.length > 0) {
        console.warn("Duplicate event IDs found:", duplicates);
      }
    }

    return transformedData;
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}

export default async function EventsPage() {
  const eventsData = await getEventsData();
  return <EventsClient eventsData={eventsData} />;
}
