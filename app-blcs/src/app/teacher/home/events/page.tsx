import dayjs, { Dayjs } from "dayjs";
import Link from "next/link";

// Interfaces that are used throughout the code.
interface Event {
	name: string
	date: Dayjs | null
	consentGiven: boolean 
}

// Temporary variables that are used throughout the code.
const events: Event[] = [
	{ name: 'Orientation Day', date: dayjs('01/02/2025'), consentGiven: true },
	{ name: 'Hackathon', date: dayjs('03/15/2025'), consentGiven: false },
	{ name: 'Career Fair', date: dayjs('10/04/2025'), consentGiven: true },
	{ name: 'Guest Lecture: AI in Industry', date: null, consentGiven: true },
	{ name: 'Team Building Workshop', date: dayjs('06/20/2025'), consentGiven: false },
	{ name: 'Semester Break Trip', date: dayjs('01/07/2025'), consentGiven: true },
	{ name: 'Tech Expo', date: dayjs('08/22/2025'), consentGiven: true },
	{ name: 'Exam Prep Seminar', date: dayjs('10/09/2025'), consentGiven: false },
	{ name: 'Open Day', date: dayjs('10/27/2025'), consentGiven: true },
	{ name: 'End of Year Party', date: dayjs('11/23/2025'), consentGiven: true }
];  
  
// This is the events component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeEventsView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Events
				</h1>

				<Link 
					href="/teacher/events" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
					<p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
				{/* Event Buttons - For each class, a button is shown on the page. */}
				{events.map((item) => (
					<Link
						key={item.name}
						href="/teacher/events/1"
					>
						<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
							<div className="content-center">
								<h2 className="text-md font-bold"> 
									{item.name} 
								</h2>

								<p className="text-sm"> 
									{
										item.date === null
										?
										"Unknown Date"
										:
										item.date.format('dddd, MMMM D, YYYY')} 
								</p>
							</div>

							{
								// Shows different elements based on the consent given for each event. 
								item.consentGiven === true 
								?
								<div className="content-center w-40 pl-2 pr-2 border border-emerald-300 rounded-sm bg-emerald-200">
									<p className="text-center"> 
										Consent Given: Yes
									</p>
								</div>
								:
								<div className="content-center w-40 pl-2 pr-2 border border-red-400 rounded-sm bg-red-300">
									<p className="text-center"> 
										Consent Given: No
									</p>
								</div>						
							}
						</div>
					</Link>
				))}
			</div>
		</>
	)
}