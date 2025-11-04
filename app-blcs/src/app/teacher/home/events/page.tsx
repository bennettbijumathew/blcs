import Link from "next/link";
import dayjs from "dayjs";
import { cookies } from "next/headers";

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK; 

interface RemoteEvent {
  ID: string;
  title?: string;
  name?: string;
  startDate: string | null;
  endDate?: string | null;
  consentGiven: boolean;
}

interface Event {
  id: string;
  name: string;
  date: dayjs.Dayjs | null;
  consentGiven: boolean;
}

// Fetch events from the backend
async function getEvents(): Promise<Event[]> {
  try {
		const cookieStore = await cookies()
		const response = await fetch(`${apiLink}/teacher/events`, {
			cache: "no-store",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
				ContentType: "application/json"
			},
		});

		if (!response.ok) {
			throw new Error("Failed to fetch events");
		}

		const remoteEvents: RemoteEvent[] = await response.json();

		// Normalize to the internal Event shape with robust date parsing
		const mapped: Event[] = remoteEvents.map((ev) => {
	  const title = ev.title ?? ev.name ?? "Untitled Event";

	  // Try to parse startDate as Unix timestamp (seconds) or as an ISO/array string
	  let start: dayjs.Dayjs | null = null;
	  if (ev.startDate) {
		const asNum = Number(ev.startDate);
		if (!Number.isNaN(asNum) && Number.isFinite(asNum)) {
		  // If it's a numeric string, treat as Unix timestamp (seconds)
		  // dayjs.unix expects seconds
		  start = dayjs.unix(asNum);
		} else {
		  // Fallback: try parsing as ISO/date string
		  const maybeParsed = dayjs(ev.startDate);
		  start = maybeParsed.isValid() ? maybeParsed : null;
		}
	  }

	  return {
		id: ev.ID,
		name: title,
		date: start,
		consentGiven: ev.consentGiven,
	  };
	});

	return mapped;
  } catch (error) {
	console.error("Error fetching events:", error as Error);
	return [];
  }
}

// Main component - server component fetching data from backend
export default async function HomeEventsView() {
  const events = await getEvents();

  return (
	<>
	  <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
		<h1 className="font-bold text-lg">Events</h1>

		<Link
		  href="/teacher/events"
		  className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
		>
		  <p className="text-sm self-center select-none"> View More </p>
		</Link>
	  </div>

	  <div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
		{events.length > 0 ? (
		  events.map((item) => {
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
			  item.date && item.date.isValid()
				? item.date.format("dddd, DD MMMM YYYY")
				: "Unknown Date";

			return (
			  <Link key={item.id} href={`/teacher/events/${item.id.replace("Event::", "")}`}>
				<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
				  <div className="content-center">
					<h2 className="text-md font-bold">{item.name}</h2>
					<p className="text-sm">{formattedDate}</p>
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