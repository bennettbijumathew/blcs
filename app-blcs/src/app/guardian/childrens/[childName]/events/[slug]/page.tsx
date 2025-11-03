import Link from "next/link";
import dayjs from "dayjs";
import { cookies } from "next/headers"

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

async function getEventDetail(eventId: string, childId: string) {
  try {
    const eventResponse = await fetch(`${apiLink}/guardian/events/${eventId}`, {cache: "no-store"});
    const eventData = await eventResponse.json();
    
    const consentResponse = await fetch(`${apiLink}/guardian/events/${eventId}/${childId}/consent`)
    const consentData = await consentResponse.json()
    
    if (!eventResponse.ok || !consentResponse.ok) {
      console.error("Failed to fetch event:", eventResponse.status, eventResponse.statusText);
      return null;
    }

    const data = {...eventData, ...consentData[0]}  
    return data || null;
  } catch (error) {
    console.error("Error fetching event detail:", error);
    return null;
  }
}

export default async function EventPage({ params }: EventPageProps) {
  const eventId = (await params).slug;  
  const cookieStore = await cookies();
  const selectedChildId = cookieStore.get("selectedChildId")?.value || "";
  const eventDetail = await getEventDetail(eventId, selectedChildId);

  const formatDate = (dateStr: string) => {
    const timestamp = typeof dateStr === "string" ? dateStr : "";
    const numericTimestamp = Number.parseInt(timestamp);
    return !isNaN(numericTimestamp)
      ? dayjs(numericTimestamp).format("dddd, DD MMMM YYYY")
      : "Invalid Date";
  };

  return (
    <div className="flex flex-col items-stretch w-full max-w-3xl mx-auto">
      <section className="m-4 p-6 border border-gray-300 rounded-lg bg-green-100 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          {eventDetail?.title || "Untitled Event"}
        </h1>
      </section>

      <section className="m-4 p-6 border border-gray-300 rounded-lg bg-white shadow-sm space-y-4">
        <div>
          <h1 className="font-semibold text-gray-800">Event Description</h1>
          <p className="text-gray-700">
            {eventDetail?.description || "No description available for this event."}
          </p>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800">Start Date</h1>
          <p className="text-gray-700">
            {eventDetail?.startDate ? formatDate(eventDetail.startDate) : "Date not available"}
          </p>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800">End Date</h1>
          <p className="text-gray-700">
            {eventDetail?.endDate ? formatDate(eventDetail.endDate) : "Date not available"}
          </p>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800">Location</h1>
          <p className="text-gray-700">
            {eventDetail?.location || "Location not specified"}
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-3 m-4">
        <Link
          href={`/guardian/childrens/${selectedChildId}/events/`}
          className="bg-white text-gray-800 py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-50 transition text-center">
          Return to Event List
        </Link>
        {
          eventDetail.consentGiven == true
          ?
          <div
            className={`py-2 px-4 rounded-lg border font-medium text-sm text-center bg-green-200 text-green-900`}>
            Consent Status: Approved
          </div>
          :
          eventDetail.consentGiven == false 
          ?
          <div
            className={`py-2 px-4 rounded-lg border font-medium text-sm text-center bg-red-200 text-red-900`}>
            Consent Status: Declined
          </div>
          :
          <div
            className={`py-2 px-4 rounded-lg border font-medium text-sm text-center bg-yellow-200 text-black`}>
            Consent Status: Pending
          </div>
        }
      </div>
    </div>
  );
}
