import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid"

// These variables are temporary data structures that are used throughout the website.
const currentDate = 'Wednesday, 20 May 2025'

const schedule = [
	{
		time: '7am',
		events: []
	},
	{
	  time: '8am',
	  events: [
			{ name: 'Morning Workout', time: '8am', color: 'bg-blue-300' }, 
			{ name: 'Morning Lunch', time: '8am', color: 'bg-pink-300' }
	  ]
	},
	{
		time: '9am',
		events: []
	},
	{
		time: '10am',
		events: [
			{ name: 'Team Standup', time: '10am', color: 'bg-green-300' }
		]
	},
	{
		time: '11am',
		events: []
	},
	{
		time: '12pm',
		events: [
			{ name: 'Lunch Break', time: '12pm', color: 'bg-yellow-300' }
		]
	},
	{
		time: '1pm',
		events: []
	},
	{
		time: '2pm',
		events: [
			{ name: 'Project Meeting', time: '2pm', color: 'bg-red-300' }
		]
	},
	{
		time: '3pm',
		events: []
	},
	{
		time: '4pm',
		events: [
			{ name: 'Code Review', time: '4pm', color: 'bg-purple-300' }
		]
	},
	{
		time: '5pm',
		events: []
	},
	{
		time: '6pm',
		events: [
			{ name: 'Wrap-up & Notes', time: '6pm', color: 'bg-gray-300' }
		]
	},
	{
		time: '7pm',
		events: []
	}
];

// This is the timetable component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function TimetableView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Timetable
				</h1>

				<a href="/student/timetable">
					<div className="border border-gray-400 pl-2 pr-2 rounded-sm hover:bg-gray-100">
						<p> View More </p>
					</div>
				</a>
			</div>

			<div className="flex flex-row w-full mb-4">
				<a href="">
					<div className="h-full p-2 text-center border border-gray-400 rounded-l-md hover:bg-gray-100">
						<ArrowLeftIcon className="size-6"/>
					</div>
				</a>

				<div className="w-full p-2 border-t border-b border-gray-400"> 
					<p className="font-bold text-center"> {currentDate} </p>
				</div>

				<a href="">
					<div className="h-full p-2 border border-gray-400 rounded-r-md hover:bg-gray-100">
						<ArrowRightIcon className="size-6"/>
					</div>
				</a>
			</div>

			<div className="overflow-y-scroll flex-1 min-h-[42dvh] max-h-[42dvh] border border-gray-400 rounded-md">
				{schedule.map((slot) => (
					<div 
						key={slot.time}
						className="flex h-28 border-b last:border-b-0 border-gray-400"
					>
						<div className="w-30 p-2 border-r border-gray-400 bg-gray-200"> 
							<p className="text-right font-bold"> {slot.time} </p>
						</div>
	
						<div className="w-full p-1"> 
							{slot.events.map((event) => (
								<div 
									key={event.name}
									className={`flex justify-between items-center h-10 p-2 m-2 rounded-md ${event.color}`}
								> 
									<h2 className="font-bold"> {event.name} </h2>
									<p> {event.time} </p>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</>
	)
}