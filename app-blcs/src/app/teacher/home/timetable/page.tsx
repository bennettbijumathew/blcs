export const dynamic = "force-dynamic";

import DayTimetable from "@/components/common/timetable/day-timetable";
import dayjs from "dayjs";
import Link from "next/link";
import Event from "../../../../interfaces/event"
import TimetableEvent from "@/interfaces/timetable";

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || "http://localhost:3000"

// This function fetches the timetable data from the ExpressJS API Route.
async function getTimetableData() {
	// This section of the code runs when there is no issues in running that piece of code.
	try {
		const response = await fetch(`${apiLink}/teacher/timetable`)
		const data = await response.json()
		const timetable: TimetableEvent[] = []
		
		// On getting the data from the API route, the data is filtered into the Timetable interface.
		for (let i = 0; i < data.length; i++) {      
			timetable.push({
				id: data[i].eventId,
				title: data[i].className,
				start: `${data[i].date}T${data[i].startTime}:00.000Z`,
				end: `${data[i].date}T${data[i].endTime}:00.000Z`,
			})
		}

		return timetable; 
	} 
	
	// This section of the code runs when there is an issue with the code.
	catch (error) {
		console.error(error);
		return [];
	}
}   

// This is the timetable component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default async function HomeTimetableView() {
	// Fetches timetable data from the DynamoDB through the ExpressJS API
	const events: TimetableEvent[] = await getTimetableData()

	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Timetable
				</h1>

				<Link 
					href="/teacher/timetable" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow border border-gray-400 rounded-md">
				<DayTimetable events={events}/>
			</div>
		</>
	)
}