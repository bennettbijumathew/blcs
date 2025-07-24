"use client"

import Link from "next/link";
import { useState } from "react";

// Interfaces that are used throughout the code.
interface Message {
    id: string
    title: string
    content: string
    type: string
}

// Temporary variables that are used throughout the code.
const messageTypes: string[] = [
    'Daily', 
    'Weekly', 
    'Class', 
    'Pinned', 
    'Future'
]

const messages: Message[] = [
	{ id: 'a1', title: 'Welcome!', content: 'We are excited to have you join us this semester.', type: messageTypes[0]},
	{ id: 'b2', title: 'Upcoming Maintenance', content: 'The system will be down for maintenance on Saturday from 2 AM to 4 AM.', type: messageTypes[1]},
	{ id: 'a3', title: 'Assignment Reminder', content: 'Do not forget to submit your Project Proposal by Friday.', type: messageTypes[2] },
	{ id: 'b4', title: 'New Event: Tech Talk', content: 'Join us for an exclusive Tech Talk with industry experts next week.', type: messageTypes[1] },
	{ id: 'c5', title: 'Survey Request', content: 'Help us improve by filling out the course feedback survey.', type: messageTypes[0] },
	{ id: 'd6', title: 'Schedule Update', content: 'Your timetable has been updated. Please check the latest version online.', type: messageTypes[3] },
	{ id: 'a7', title: 'Holiday Notice', content: 'The university will be closed next Monday for a public holiday.', type: messageTypes[4]},
	{ id: 'b8', title: 'Library Access', content: 'New resources have been added to the digital library—check them out!', type: messageTypes[0] },
	{ id: 'c9', title: 'Exam Tips', content: 'Prepare effectively for your finals with our top revision tips.', type: messageTypes[0] },
	{ id: 'd10', title: 'Thank You!', content: 'Thanks for a great semester—we wish you the best in your studies!', type: messageTypes[1] }
]

// This is the messages component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeMessagesView() {
	const [selectedType, setSelectedType] = useState<string>(messageTypes[0])

	return (
		<> 
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Messages
				</h1>

				<Link 
					href="/student/messages" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			<div className="flex flex-row w-full mb-5  cursor-pointer select-none">
				{messageTypes.map((type) => (
					// The styling of the button is changed based on the selected message type. 
					type == selectedType
					?
					// Styling for the selected button
					<a
						key={type}
						onClick={() => setSelectedType(type)}
						className="flex-1 py-1 bg-emerald-700 border-1 border-r-0 last:border-r-1 border-gray-400 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors"
					>
						<p className="text-center font-semibold text-white">
							{type}
						</p>
					</a>
					:
					// Styling for the normal button
					<a
						key={type}
						onClick={() => setSelectedType(type)}
						className="flex-1 py-1 hover:bg-gray-100 border-1 border-r-0 last:border-r-1 border-gray-400 first:rounded-l-md last:rounded-r-md transition-colors"
					>
						<p className="text-center font-semibold">
							{type}
						</p>
					</a>
				))}
			</div>


			{/* List of Messages - For each message, a preview  is shown on the page. */}
            <div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
                {messages.map((message) => (
					// If the messages belong to the chosen message type, print out the element.
					message.type == selectedType
					?
					<Link 
						key={message.id}
                        href={`/student/messages/${message.id}`}
					>
						<div 
							className="flex flex-col max-h-30 mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors"
						>
							<h2 className="text-md font-bold"> 
								{message.title} 
							</h2>

							<p className="text-sm overflow-hidden text-ellipsis"> 
								{message.content} 
							</p>
						</div>
					</Link>
					:
					null
				))}    
            </div>
		</>
	)
}