'use client';
import { useSearchParams } from "next/navigation";
import Link from "next/link";


export default function EventPage() {

	const searchParams = useSearchParams();
	const eventName = searchParams.get('name')
	const eventConsent = searchParams.get('consent')
	return (
    <>
		{/* Welcome Bar */}
		<section className="flex h-fit sm:h-20 lg:h-24 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg bg-green-100">
			<div className="flex-1 content-center text-left">
				<h1 className="font-bold text-3xl"> 
					{eventName}
				</h1>
			</div>
		</section>

		<section className="flex h-fit sm:h-20 lg:h-200 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
			<div className="flex-1 text-left">
				<h1 className="font-bold"> 
					Event Description
				</h1>
				<p>
					Get ready to move and groove at our Dance Club, organized by our awesome Dance Club teacher! Whether you&apos;ve got two left feet or you&apos;re born to perform, this is your chance to shine. <br/><br /><br /><br /><br />
				</p>
				<h1 className="font-bold"> 
					Whats Happening:
				</h1>
				<p>
					A fun and energetic dance practice session where you can learn new moves, improve your skills, and vibe with fellow dancers! <br/><br /><br /><br /><br />
				</p>
				<h1 className="font-bold"> 
					Day:
				</h1>
				<p>
					Tuesday, 22 April 2025 <br/><br /><br /><br /><br />
				</p>
				<h1 className="font-bold"> 
					Time:
				</h1>
				<p>
					10:00 AM <br/><br /><br /><br /><br />
				</p>
				<h1 className="font-bold"> 
					Location:
				</h1>
				<p>
					Melbourne Central
				</p>
			</div>
		</section>
		
		<button className="fixed bottom-3 left-14 bg-white text-black py-2 px-4 rounded-xl border border-gray-400">
			<Link href="/student/events/eventslist">
			Return to Event List
			</Link>
            
		</button>
		<button className={`fixed bottom-3 right-14 text-black py-2 px-4 rounded-xl border border-gray-400 ${eventConsent === "Yes" ? "bg-green-200" : eventConsent === "No" ? "bg-red-200" : ""}`}>
            Consent Given: {eventConsent}
		</button>
	</>
	)
}
