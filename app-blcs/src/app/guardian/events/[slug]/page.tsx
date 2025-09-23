import Link from "next/link";
import { notFound } from "next/navigation";
import dayjs from "dayjs";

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
    <>
      <section className="flex h-fit sm:h-20 lg:h-24 mb-0 sm:mb-0 lg:mb-0 m-3 sm:m-4 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
        <div className="flex-1 content-center text-left">
          <h1 className="font-bold text-lg">{eventDetail?.title || "Untitled Event"}</h1>
        </div>
      </section>

      <section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
        <div className="flex-1 text-left">
          <h1 className="font-bold">Event Description</h1>
          <p>{eventDetail?.description || "No description available for this event."}</p>

          <h1 className="font-bold pt-4">Start Date</h1>
          <p>{eventDetail?.startDate ? formatDate(eventDetail.startDate) : "Date not available"}</p>

          <h1 className="font-bold pt-4">End Date</h1>
          <p>{eventDetail?.endDate ? formatDate(eventDetail.endDate) : "Date not available"}</p>

          <h1 className="font-bold pt-4">Location</h1>
          <p>{eventDetail?.location || "Location not specified"}</p>
        </div>
      </section>

      <div className="flex justify-between m-3 sm:m-4 lg:m-5">
        <div className="bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
          <Link href="/guardian/events">Return to Event List</Link>
        </div>

        <div className={`py-2 px-4 rounded-xl border border-gray-400 ${badgeClasses}`}>
          Consent Status: {consentText}
        </div>
      </div>
    </>
  );
}