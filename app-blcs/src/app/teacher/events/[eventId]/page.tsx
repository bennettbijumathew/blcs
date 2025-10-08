// // Front end code with dummy data
// "use client";

// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { Suspense } from "react";
// import PageHeader from "@/components/teacher/page/header";
// import { ChevronLeftIcon } from "@heroicons/react/24/outline";
// import dayjs, { Dayjs } from "dayjs";

// const pageLink = "/teacher/events"

// interface Participant {
// 	name: string
// 	consentGiven: boolean
// };

// interface Event {
// 	id: string
// 	name: string
// 	date: Dayjs
// 	particpants: Participant[]
// };

// const currentEvent: Event = {
// 	id: "LSN5",
// 	date: dayjs().subtract(6, 'days').hour(11).minute(45),
// 	name: 'Team Building Workshop',
// 	particpants: [
// 		{ name: "Ian Thomas", consentGiven: false },
// 		{ name: "Jade Patel", consentGiven: true },
// 		{ name: "George Miller", consentGiven: true },
// 		{ name: "Hannah Davis", consentGiven: true },
// 		{ name: "Ethan Brown", consentGiven: false },
// 		{ name: "Fiona Green", consentGiven: true },
// 		{ name: "Charlie Lee", consentGiven: true },
// 		{ name: "Dana White", consentGiven: true },
// 	]

// }

// export default function EventPage() {
// 	const searchParams = useSearchParams();
// 	const eventName = searchParams.get("name") || "Untitled Event";

// 	return (
// 		<Suspense 
// 			fallback={ <div> Loading Event... </div> }
// 		>
// 			<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
// 				<PageHeader title={eventName} color={'bg-green-100'}>
// 					<Link 
// 						className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border bg-white border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
// 						href={pageLink}
// 					>
// 						<ChevronLeftIcon className="size-4"/>
// 						<p className="text-sm sm:text-base"> Go to Events </p>
// 					</Link>

// 				</PageHeader>

// 				<section className="flex flex-1 flex-row gap-3 sm:gap-4 lg:gap-5">
// 					<div className="flex-3 text-left p-4 border border-gray-400 rounded-lg">
// 						<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
// 							<h1 className="font-bold text-lg">
// 								Event Page
// 							</h1>
// 						</div>

// 						<h1 className="font-bold">Event Description</h1>
// 						<p>
// 							Get ready to move and groove at our Dance Club, organized by our
// 							awesome Dance Club teacher! Whether you&apos;ve got two left feet or
// 							you&apos;re born to perform, this is your chance to shine.
// 						</p>

// 						<h1 className="font-bold pt-4">What&apos;s Happening:</h1>
// 						<p>
// 							A fun and energetic dance practice session where you can learn new
// 							moves, improve your skills, and vibe with fellow dancers!
// 						</p>

// 						<h1 className="font-bold pt-4">Day:</h1>
// 						<p>Tuesday, 22 April 2025</p>
						
// 						<h1 className="font-bold pt-4">Time:</h1>
// 						<p>10:00 AM</p>

// 						<h1 className="font-bold pt-4">Location:</h1>
// 						<p>Melbourne Central</p>
// 					</div>

// 					<div className="flex flex-col flex-2 text-left p-4 border border-gray-400 rounded-lg">
// 					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
// 						<h1 className="font-bold text-lg">
// 							Particpants List
// 						</h1>
// 					</div>
						
// 						<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
// 							{currentEvent.particpants.map((person) => (
// 								<div 
// 									className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors"
// 									key={person.name}
// 								>
// 									<div className="content-center">
// 										<h2 className="text-sm font-bold">{person.name}</h2>
// 										<p className={`text-sm ${person.consentGiven ? 'text-green-900' : 'text-red-800'}`}>
// 											Consent Given: {person.consentGiven ? 'Yes' : 'No'}
// 										</p>
// 									</div>

// 									<div className={`h-14 w-14 rounded-sm bg-gray-400`}> </div>
// 								</div>
// 							))}
// 						</div>
// 					</div>
// 				</section>
// 			</div>
// 		</Suspense>
//   );
// }

// Backend to Frontend connection 
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";

interface Event {
  ID: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  location: string;
  viewers: string[];
  consent?: string;
}

async function getEvent(eventId: string): Promise<Event | null> {
  try {
    const response = await fetch(`http://localhost:3000/teacher/events/${eventId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const event = await response.json();
    return event;
  } catch (error) {
    console.error("Error fetching event:", error);
    return null;
  }
}

export default async function TeacherEventDetailPage({
  params,
}: {
  // In the App Router, params can be a promise. Accept either shape.
  params: { eventId: string } | Promise<{ eventId: string }>;
}) {
  // Await params before using
  const { eventId } = (await params) as { eventId: string };

  const event = await getEvent(eventId);

  if (!event) {
    notFound();
  }

  const formatDate = (timestamp: string) => {
    const numericTimestamp = Number.parseInt(timestamp);
    return !isNaN(numericTimestamp)
      ? dayjs.unix(numericTimestamp).format("dddd, DD MMMM YYYY")
      : "Invalid Date";
  };

  // Compute consent display similarly to the list view
  const consentValue = event?.consent;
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
          <h1 className="font-bold text-lg">{event?.title || "Untitled Event"}</h1>
        </div>
      </section>

<section className="flex h-fit sm:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
  <div className="flex-1 text-left">
    {event?.description && (
      <>
        <h2 className="font-semibold text-gray-700 mb-1">Event Description</h2>
        <p>{event.description}</p>
      </>
    )}

    {event?.startDate && (
      <>
        <h2 className="font-semibold text-gray-700 mt-4 mb-1">Start Date</h2>
        <p>{formatDate(event.startDate)}</p>
      </>
    )}

    {event?.endDate && (
      <>
        <h2 className="font-semibold text-gray-700 mt-4 mb-1">End Date</h2>
        <p>{formatDate(event.endDate)}</p>
      </>
    )}

    {event?.location && (
      <>
        <h2 className="font-semibold text-gray-700 mt-4 mb-1">Location</h2>
        <p>{event.location}</p>
      </>
    )}
  </div>
</section>


      <div className="flex justify-between m-3 sm:m-4 lg:m-5">
        <div className="bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
          <Link href="/teacher/events">Return to Events</Link>
        </div>

        <div className={`py-2 px-4 rounded-xl border border-gray-400 ${badgeClasses}`}>
          Consent Status: {consentText}
        </div>
      </div>
    </>
  );
}

