import Link from "next/link";
import { notFound } from "next/navigation";
import dayjs from "dayjs";
import { cookies } from "next/headers"

interface EventDetail {
  eventId: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  location: string;
  viewers: string[];
  metadata: string;
  consent?: string;
}

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

async function getEventDetail(eventId: string): Promise<EventDetail | null> {
  try {
    const response = await fetch(`http://localhost:3000/guardian/events/${eventId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Failed to fetch event:", response.status, response.statusText);
      return null;
    }

    const event = await response.json();
    return event || null;
  } catch (error) {
    console.error("Error fetching event detail:", error);
    return null;
  }
}

export default async function EventPage({ params }: EventPageProps) {
  const eventId = (await params).slug;
  const eventDetail = await getEventDetail(eventId);

  const cookieStore = await cookies();
  const selectedChildId = cookieStore.get("selectedChildId")?.value;

  if (!eventDetail || !eventId) {
    notFound();
  }

  const formatDate = (dateStr: string) => {
    const timestamp = typeof dateStr === "string" ? dateStr : "";
    const numericTimestamp = Number.parseInt(timestamp);
    return !isNaN(numericTimestamp)
      ? dayjs.unix(numericTimestamp).format("dddd, DD MMMM YYYY")
      : "Invalid Date";
  };

  // Compute consent display similarly to the list view
  const consentValue = eventDetail?.consent;
  const isYes = typeof consentValue === "string" && consentValue.toLowerCase() === "yes";
  const isNo = typeof consentValue === "string" && consentValue.toLowerCase() === "no";
  const consentText = isYes ? "Yes" : isNo ? "No" : "Pending";
  const badgeClasses =
    isYes ? "bg-green-200 text-green-900" : isNo ? "bg-red-200 text-red-900" : "bg-yellow-200 text-black";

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

        <div
          className={`py-2 px-4 rounded-lg border font-medium text-sm text-center ${badgeClasses}`}>
          Consent Status: {consentText}
        </div>
      </div>
    </div>
  );
}
