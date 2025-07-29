"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import PageHeader from "@/components/teacher/page/page-header";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";

const pageLink = "/teacher/events"

interface Participant {
	name: string
	consentGiven: boolean
};

interface Event {
	id: string
	name: string
	date: Dayjs
	particpants: Participant[]
};

const currentEvent: Event = {
	id: "LSN5",
	date: dayjs().subtract(6, 'days').hour(11).minute(45),
	name: 'Team Building Workshop',
	particpants: [
		{ name: "Ian Thomas", consentGiven: false },
		{ name: "Jade Patel", consentGiven: true },
		{ name: "George Miller", consentGiven: true },
		{ name: "Hannah Davis", consentGiven: true },
		{ name: "Ethan Brown", consentGiven: false },
		{ name: "Fiona Green", consentGiven: true },
		{ name: "Charlie Lee", consentGiven: true },
		{ name: "Dana White", consentGiven: true },
	]

}

export default function EventPage() {
	const searchParams = useSearchParams();
	const eventName = searchParams.get("name") || "Untitled Event";

	return (
		<Suspense 
			fallback={ <div> Loading Event... </div> }
		>
			<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
				<PageHeader title={eventName} color={'bg-green-100'}>
					<Link 
						className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border bg-white border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
						href={pageLink}
					>
						<ChevronLeftIcon className="size-4"/>
						<p className="text-sm sm:text-base"> Go to Events </p>
					</Link>

				</PageHeader>

				<section className="flex flex-1 flex-row gap-3 sm:gap-4 lg:gap-5">
					<div className="flex-3 text-left p-4 border border-gray-400 rounded-lg">
						<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
							<h1 className="font-bold text-lg">
								Event Page
							</h1>
						</div>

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

					<div className="flex flex-col flex-2 text-left p-4 border border-gray-400 rounded-lg">
					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
						<h1 className="font-bold text-lg">
							Particpants List
						</h1>
					</div>
						
						<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
							{currentEvent.particpants.map((person) => (
								<div 
									className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors"
									key={person.name}
								>
									<div className="content-center">
										<h2 className="text-sm font-bold">{person.name}</h2>
										<p className={`text-sm ${person.consentGiven ? 'text-green-900' : 'text-red-800'}`}>
											Consent Given: {person.consentGiven ? 'Yes' : 'No'}
										</p>
									</div>

									<div className={`h-14 w-14 rounded-sm bg-gray-400`}> </div>
								</div>
							))}
						</div>
					</div>
				</section>
			</div>
		</Suspense>
  );
}
