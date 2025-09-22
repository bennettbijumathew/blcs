// // Frontend with Dummy Data
// "use client";

// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { Suspense } from "react";

// export default function EventPage() {
//   const searchParams = useSearchParams();
//   const eventName = searchParams.get("name") || "Untitled Event";
//   const eventConsent = searchParams.get("consent") || "Unknown";

//   return (
//     <Suspense fallback={<div> Loading Event... </div>}>
//       <section className="flex h-fit sm:h-20 lg:h-24 mb-0 sm:mb-0 lg:mb-0 m-3 sm:m-4 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
//         <div className="flex-1 content-center text-left">
//           <h1 className="font-bold text-lg">{eventName}</h1>
//         </div>
//       </section>

//       <section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
//         <div className="flex-1 text-left">
//           <h1 className="font-bold">Event Description</h1>
//           <p>
//             Get ready to move and groove at our Dance Club, organized by our
//             awesome Dance Club teacher! Whether you&apos;ve got two left feet or
//             you&apos;re born to perform, this is your chance to shine.
//           </p>
//           <h1 className="font-bold pt-4">What&apos;s Happening:</h1>
//           <p>
//             A fun and energetic dance practice session where you can learn new
//             moves, improve your skills, and vibe with fellow dancers!
//           </p>
//           <h1 className="font-bold pt-4">Day:</h1>
//           <p>Tuesday, 22 April 2025</p>
//           <h1 className="font-bold pt-4">Time:</h1>
//           <p>10:00 AM</p>
//           <h1 className="font-bold pt-4">Location:</h1>
//           <p>Melbourne Central</p>
//         </div>
//       </section>

//       <div className="flex justify-between m-3 sm:m-4 lg:m-5">
//         <div className="bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
//           <Link href="/student/events">Return to Event List</Link>
//         </div>

//         <div
//           className={`text-black py-2 px-4 rounded-xl border border-gray-400 ${
//             eventConsent === "Yes"
//               ? "bg-green-200"
//               : eventConsent === "No"
//               ? "bg-red-200"
//               : ""
//           }`}
//         >
//           Consent Given: {eventConsent}
//         </div>
//       </div>
//     </Suspense>
//   );
// }

// Frontend to Backend connection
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

async function getEventDetail(eventId: string): Promise<EventDetail | null> {
  try {
    const response = await fetch(`http://localhost:3000/student/events/${eventId}`, {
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

export default async function StudentEventDetailPage({
  params,
}: {
  // In the App Router, params can be a promise. Accept either shape.
  params: { eventId: string } | Promise<{ eventId: string }>;
}) {
  // Await params before using
  const { eventId } = (await params) as { eventId: string };

  const eventDetail = await getEventDetail(eventId);

  if (!eventDetail) {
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
    isYes
      ? "bg-green-200 text-green-900"
      : isNo
      ? "bg-red-200 text-red-900"
      : "bg-yellow-200 text-black";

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
          <p>
            {eventDetail?.startDate ? formatDate(eventDetail.startDate) : "Date not available"}
          </p>

          <h1 className="font-bold pt-4">End Date</h1>
          <p>
            {eventDetail?.endDate ? formatDate(eventDetail.endDate) : "Date not available"}
          </p>

          <h1 className="font-bold pt-4">Location</h1>
          <p>{eventDetail?.location || "Location not specified"}</p>
        </div>
      </section>

      <div className="flex justify-between m-3 sm:m-4 lg:m-5">
        <div className="bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
          <Link href="/student/events">Return to Event List</Link>
        </div>

        <div className={`py-2 px-4 rounded-xl border border-gray-400 ${badgeClasses}`}>
          Consent Status: {consentText}
        </div>
      </div>
    </>
  );
}
