import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface MessageData {
  id: number;
  title: string;
  content: string[];
  author: string;
  date: string;
}

// Mock data for messages
const messages: MessageData[] = [ 
	{
		id: 1,
		title: "Prayer",
		date: "Monday, 7 April 2025",
		author: "Kevin Knowles",
		content: ["Welcome to the weekly prayer gathering.", "My name is Kevin and I'll be leading today."]
	},
	{
		id: 2,
		title: "Chess Club Meet!",
		date: "Monday, 7 April 2025",
		author: "Zach Edey",
		content: ["Join us for a fun session of chess!", "All skill levels welcome."]
	},
	{
		id: 3,
		title: "Canteen Special!",
		date: "Tuesday, 8 April 2025",
		author: "Joseph Dane",
		content: ["This week's special is spaghetti bolognese.", "Only available on Tuesday!"]
	},
	{
		id: 4,
		title: "Dance Practice on Friday",
		date: "Thursday, 10 April 2025",
		author: "Lorry Gaine",
		content: ["Reminder: Dance practice has been moved to Friday.", "Please be on time at 3 PM."]
	},
	{
		id: 5,
		title: "Parent Teacher Conference",
		date: "Thursday, 10 April 2025",
		author: "Clark Kent",
		content: ["Conferences begin at 9 AM.", "Make sure your parents have booked a time."]
	},
	{
		id: 6,
		title: "School Holiday Dates",
		date: "Friday, 11 April 2025",
		author: "Bruce Wayne",
		content: ["Term break starts from 14 April.", "Classes resume on 28 April."]
	},
	{
		id: 7,
		title: "Basketball Team",
		date: "Saturday, 12 April 2025",
		author: "Markelle Fultz",
		content: ["Team meeting at the gym at 10 AM.", "Bring your gear and water bottles."]
	},
	{
		id: 8,
		title: "Dance",
		date: "Sunday, 13 April 2025",
		author: "Maria Lane",
		content: ["We are preparing for the interschool dance fest.", "Next rehearsal is on Monday."]
	},
	{
		id: 9,
		title: "Casting for the 'The New Dawn' play",
		date: "Monday, 14 April 2025",
		author: "Sandra Mathew",
		content: ["Auditions begin next week.", "Sign-up sheets are outside the drama room."]
	},
	{
		id: 10,
		title: "Math Assignment Due",
		date: "Tuesday, 15 April 2025",
		author: "John Smith",
		content: ["Assignment 4 is due by 5 PM.", "Submit through the online portal."]
	},
];


export default async function MessagePage({params,}: { params: Promise<{ messageId: number }>}) {
	const messageId = (await params).messageId
	const message = messages[messageId]

	// Render a loading state or redirect message if announcement data is not yet available
	if (!message) {
		return <div className="p-6 text-center text-gray-500">Message is not avaliable</div>;
	}

	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
			{/* Message Title */}
			<section className="flex justify-between h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg content-center">
				<h1 className="text-lg font-bold content-center"> 
					{message.title}
				</h1>

				<Link
					href="/student/messages"
					className="content-center"
				>
					<div className="h-10 px-2 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center content-center">
						<ChevronLeftIcon className="w-4 h-4" />
						Back to Messages
					</div>
				</Link>
			</section>


			{/* Content */}
			<div className="mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
				{/* Message Poster */}
				<div className="flex items-center gap-3 mb-6">
					<div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
						<UserIcon className="w-6 h-6 text-gray-600" />
					</div>

					<div>
						<h3 className="text-lg font-semibold text-black">{message.author}</h3>
						<p className="text-gray-500 text-sm">Posted {message.date}</p>
					</div>
				</div>

				{/* Message Content */}
				<div className="text-gray-800 leading-relaxed space-y-3">
					{message.content.map((paragraph, index) => (
						<p key={index}>{paragraph}</p>
					))}
				</div>

				{/* Optional buttons */}
				<div className="flex gap-4 mt-6">
					{/* Add share, comment, print buttons if needed */}
				</div>
			</div>
		</div>
  );
}
