import DayTimetable from "@/components/common/timetable/day-timetable";
import dayjs from "dayjs";
import Link from "next/link";
import Event from "../../../../interfaces/event"

const apiLink = "http://localhost:3000"

// This function fetches the events data from the ExpressJS API Route.
async function getEventData() {
	try {
		const response = await fetch(`${apiLink}/student/events`)
		const data = await response.json()
		const events: Event[] = []
		
		for (let i = 0; i < data.length; i++) {
			events.push({
				id: data[i].eventId,
				title: data[i].title,
				start: dayjs.unix(data[i].startDate).toISOString(),
				end: dayjs.unix(data[i].endDate).toISOString(),
				extendedProps: {
					type: 'event',
				},
				description: data[i].description
			})
		}
		return events; 
	} 
	
	catch (error) {
		console.error(error);
		return [];
	}








	// const response = await fetch(`${apiLink}/student/events`)
	
	// // If the response isn't valid, an empty array is returned.
	// if (!response.ok) {
	// 	return []; 
	// }

	// const data = await response.json()
	// const events: Event[] = []
	
	// // On getting the data from the API route, the data is filtered into the Event interface.
	// for (let i = 0; i < data.length; i++) {
	// 	events.push({
	// 		id: data[i].eventId,
	// 		title: data[i].title,
	// 		start: dayjs.unix(data[i].startDate).toISOString(),
	// 		end: dayjs.unix(data[i].endDate).toISOString(),
	// 		extendedProps: {
	// 			type: 'event',
	// 		},
	// 		description: data[i].description
	// 	})
	// }

	// return events; 
}   

// This is the timetable component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default async function HomeTimetableView() {
	// Fetches events data from the DynamoDB through the ExpressJS API
	const events: Event[] = await getEventData()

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