'use client'

import { useState } from "react";

// These variables are temporary data structures that are used throughout the website.
const messageTypes = [
	'Daily', 
	'Weekly', 
	'Class', 
	'Pinned', 
	'Future'
]

const messages = [
	{ title: 'Welcome!', message: 'We are excited to have you join us this semester.', type: messageTypes[0]},
	{ title: 'Upcoming Maintenance', message: 'The system will be down for maintenance on Saturday from 2 AM to 4 AM.', type: messageTypes[1]},
	{ title: 'Assignment Reminder', message: 'Do not forget to submit your Project Proposal by Friday.', type: messageTypes[2] },
	{ title: 'New Event: Tech Talk', message: 'Join us for an exclusive Tech Talk with industry experts next week.', type: messageTypes[1] },
	{ title: 'Survey Request', message: 'Help us improve by filling out the course feedback survey.', type: messageTypes[0] },
	{ title: 'Schedule Update', message: 'Your timetable has been updated. Please check the latest version online.', type: messageTypes[3] },
	{ title: 'Holiday Notice', message: 'The university will be closed next Monday for a public holiday.', type: messageTypes[4]},
	{ title: 'Library Access', message: 'New resources have been added to the digital library—check them out!', type: messageTypes[0] },
	{ title: 'Exam Tips', message: 'Prepare effectively for your finals with our top revision tips.', type: messageTypes[0] },
	{ title: 'Thank You!', message: 'Thanks for a great semester—we wish you the best in your studies!', type: messageTypes[1] }
];

// This is the messages component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function MessagesView() {
	const [selectedType, setSelectedType] = useState(messageTypes[0])
	
	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-2 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Messages
				</h1>

				<a href="student/messages">
					<div className="border border-gray-400 pl-2 pr-2 rounded-sm hover:bg-gray-100">
						<p> View More </p>
					</div>
				</a>
			</div>

			<div className="flex flex-row w-full mb-5 border border-gray-400 rounded-md">
				{messageTypes.map((item) => (
					// The styling of the button is changed based on the selected message type. 
					item == selectedType
					?
					// Selecting an message type, changes the message type. 
					<a 
						className="flex-1 pt-1 pb-1 first:border-l-0 border-l-1 border-gray-400 bg-emerald-700 text-white"
						key={item}
						onClick={() => setSelectedType(item)}
					>
						<div className="text-center font-bold">
							{item}
						</div>
					</a>
					:
					<a 
						className="flex-1 pt-1 pb-1 first:border-l-0 border-l-1 border-gray-400"
						key={item}
						onClick={() => setSelectedType(item)}
					>
						<div className="text-center font-bold">
							{item}
						</div>
					</a>
				))}
			</div>


			{/* List of Messages - For each message, a preview  is shown on the page. */}
			<div className="overflow-y-scroll flex-1 min-h-[42dvh] max-h-[42dvh]">
				{messages.map((item) => (
					// If the messages belong to the chosen message type, print out the element.
					item.type == selectedType
					?
					<a 
						key={item.title}
						href="student/messages/1"
					>
						<div 
							className="flex flex-col max-h-30 mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100"
						>
							<h2 className="text-md font-bold"> 
								{item.title} 
							</h2>

							<p className="text-sm overflow-hidden text-ellipsis"> 
								{item.message} 
							</p>
						</div>
					</a>
					:
					null
				))}
			</div>
		</>
	)
}