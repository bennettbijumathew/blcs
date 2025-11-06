import Link from "next/link";
import dayjs from "dayjs";
import { cookies } from "next/headers";

interface Event {
  ID: string;
  METADATA: string
  consentGiven: boolean | null
  endDate: dayjs.Dayjs | string | null;
  title: string;
  location: string;
  startDate: dayjs.Dayjs | string | null;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK;

// Fetch events from the backend
async function getEvents(): Promise<Event[]> {
  try {
    const cookieStore = await cookies()

    const response = await fetch(`${apiLink}/student/events`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
        ContentType: "application/json"
      },
      credentials: "include",
      // cache: 'force-cache'
    });

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }

    const data = await response.json()

    // Filter Details entries for events
    const detailsOnly = data.filter((item: any) => item.METADATA === 'Details')
    
    // Filter Attendees entries for consents (all consent records)
    const attendeesOnly = data.filter((item: any) => 
      item.METADATA?.startsWith('Attendees::')
    )
    
    // Show all events with their consent status
    const eventsWithConsent = detailsOnly.map((event: any) => {
      const eventId = event.ID?.replace('Event::', '')
      const consent = attendeesOnly.find((attendee: any) => 
        attendee.ID?.replace('Event::', '') === eventId
      )

      return {
        ...event,
        consentGiven: consent?.consentGiven === true ? true : 
                      consent?.consentGiven === false ? false : null
      }
    })

    return eventsWithConsent;
  } catch (error) {
    console.error("Error fetching events:", error as Error);
    return [];
  }
}

// Main component - server component fetching data from backend
export default async function HomeEventsView() {
  const events: Event[] = await getEvents();

  return (
    <>
      <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
        <h1 className="font-bold text-lg">Events</h1>

        <Link
          href="/student/events"
          className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
        >
          <p className="text-sm self-center select-none"> View More </p>
        </Link>
      </div>

      <div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
        {events.length > 0 ? (
          events.map((item, index) => {
            // Compute consent text with a fallback to "Pending" if not clearly defined
            const consentText =
              item.consentGiven === true
                ? "Yes"
                : item.consentGiven === false
                ? "No"  
                : "Pending";

            // Determine badge color based on consent status
            const badgeClasses =
              item.consentGiven === true
                ? "bg-green-200 text-green-900"
                : item.consentGiven === false
                ? "bg-red-200 text-red-900"
                : "bg-yellow-200 text-black";

            // Format date safely
            const formattedDate =
              dayjs(item.startDate) && dayjs(item.startDate).isValid()
                ? dayjs(item.startDate).format("dddd, DD MMMM YYYY")
                : "Unknown Date";

            return (
              <Link key={index} href={`/student/events/${item.ID}`}>
                <div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
                  <div className="content-center">
                    <h2 className="text-md font-bold">{item.title}</h2>
                    <p className="text-sm">{formattedDate != undefined && formattedDate}</p>
                  </div>

                  <div className={`py-1 flex items-center justify-center rounded-lg border border-gray-400 ${badgeClasses} min-w-52`}>
                    Consent Status: {consentText}
                  </div>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="p-4 text-gray-500">No events found.</div>
        )}
      </div>
    </>
  );
}
