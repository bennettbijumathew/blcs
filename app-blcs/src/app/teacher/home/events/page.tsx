import dayjs, { Dayjs } from "dayjs";
import Link from "next/link";

// Interfaces that are used throughout the code.
interface Event {
	id: string
	name: string
	date: Dayjs | null
}

// Temporary variables that are used throughout the code.
const pageLink = "/teacher/events/"

const events: Event[] = [
	{ 
		id: "1",
		name: 'Orientation Day', 
		date: dayjs('01/02/2025'), 
	},
	{ 
		id: "2",
		name: 'Hackathon', 
		date: dayjs('03/15/2025'), 
	},
	{ 
		id: "3",
		name: 'Career Fair', 
		date: dayjs('10/04/2025'), 
	},
	{ 
		id: "4",
		name: 'Guest Lecture: AI in Industry', 
		date: null, 
	},
	{ 
		id: "5",
		name: 'Team Building Workshop', 
		date: dayjs('06/20/2025'),
	},
	{ 
		id: "6",
		name: 'Semester Break Trip', 
		date: dayjs('01/07/2025'), 
	},
	{ 
		id: "7",
		name: 'Tech Expo', 
		date: dayjs('08/22/2025'), 
	},
	{ 
		id: "8",
		name: 'Exam Prep Seminar', 
		date: dayjs('10/09/2025'), 
	},
	{ 
		id: "9",
		name: 'Open Day', 
		date: dayjs('10/27/2025'), 
	},
	{ 
		id: "10",
		name: 'End of Year Party', 
		date: dayjs('11/23/2025'), 
	}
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
					href={pageLink}
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
					<p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
				{events.map((event) => (
					<Link
						key={event.name}
						href={`${pageLink}${event.id}`}
					>
						<div className="flex flex-col mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
							<h2 className="text-md font-bold"> 
								{event.name} 
							</h2>

							<p className="text-sm"> 
								{
									event.date === null
									?
									"Unknown Date"
									:
									event.date.format('dddd, MMMM D, YYYY')
								} 
							</p>
						</div>
					</Link>
				))}
			</div>
		</>
	)
}