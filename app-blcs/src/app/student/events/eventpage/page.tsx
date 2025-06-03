// File: src/app/student/events/eventpage/page.tsx

import Link from "next/link";


export default function EventPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const eventName =
    typeof searchParams.name === "string"
      ? searchParams.name
      : "Untitled Event";

  const eventConsent =
    typeof searchParams.consent === "string" ? searchParams.consent : "Unknown";

  return (
    <>
      {/* Welcome Bar */}
      <section className="flex h-fit sm:h-20 lg:h-24 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
        <div className="flex-1 content-center text-left">
          <h1 className="font-bold text-3xl">{eventName}</h1>
        </div>
      </section>

      <section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
        <div className="flex-1 text-left">
          <h1 className="font-bold">Event Description</h1>
          <p>
            Get ready to move and groove at our Dance Club, organized by our
            awesome Dance Club teacher! Whether you&apos;ve got two left feet or
            you&apos;re born to perform, this is your chance to shine.
          </p>
          <h1 className="font-bold pt-4">What&apos;s Happening:</h1>
          <p>
            A fun and energetic dance practice session where you can learn new
            moves, improve your skills, and vibe with fellow dancers!
          </p>
          <h1 className="font-bold pt-4">Day:</h1>
          <p>Tuesday, 22 April 2025</p>
          <h1 className="font-bold pt-4">Time:</h1>
          <p>10:00 AM</p>
          <h1 className="font-bold pt-4">Location:</h1>
          <p>Melbourne Central</p>
        </div>
      </section>

      <div>
        <Link href="/student/events/eventslist">
          <button className="fixed bottom-3 left-14 bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
            Return to Event List
          </button>
        </Link>
        <button
          className={`fixed bottom-3 right-14 text-black py-2 px-4 rounded-xl border border-gray-400 ${
            eventConsent === "Yes"
              ? "bg-green-200"
              : eventConsent === "No"
              ? "bg-red-200"
              : ""
          }`}
        >
          Consent Given: {eventConsent}
        </button>
      </div>
    </>
  );
}
