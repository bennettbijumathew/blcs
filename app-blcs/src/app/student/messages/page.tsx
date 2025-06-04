'use client'

import { useState, Suspense } from "react"
import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface MessageData {
	id: number
	title: string
	date: string 
	author: string
}

const initialMessages: MessageData[] = [ 
	{
		id: 0,
		title: "Prayer",
		date: "Monday, 7 April 2025",
		author: "Kevin Knowles"
	},
	{
		id: 1,
		title: "Chess Club Meet!",
		date: "Monday, 7 April 2025",
		author: "Zach Edey"
	},
	{
		id: 2,
		title: "Canteen Special!",
		date: "Tuesday, 8 April 2025",
		author: "Joseph Dane"
	},
	{
		id: 3,
		title: "Dance Practice on Friday",
		date: "Thursday, 10 April 2025",
		author: "Lorry Gaine"
	},
	{
		id: 4,
		title: "Parent Teacher Conference",
		date: "Thursday, 10 April 2025",
		author: "Clark Kent"
	},
	{
		id: 5,
		title: "School Holiday Dates",
		date: "Friday, 11 April 2025",
		author: "Bruce Wayne"
	},
	{
		id: 6,
		title: "Basketball Team",
		date: "Saturday, 12 April 2025",
		author: "Markelle Fultz"
	},
	{
		id: 7,
		title: "Dance",
		date: "Sunday, 13 April 2025",
		author: "Maria Lane"
	},
	{
		id: 8,
		title: "Casting for the 'The New Dawn' play",
		date: "Monday, 14 April 2025",
		author: "Sandra Mathew"
	},
	{
		id: 9,
		title: "Math Assignment Due",
		date: "Tuesday, 15 April 2025",
		author: "John Smith"
	}
];

// Define a separate component that uses useSearchParams
function MessagesContent() {
	const [searchTerm, setSearchTerm] = useState<string>("");
	const [currentPage, setCurrentPage] = useState<number>(1);

	const [messages] = useState<MessageData[]>(initialMessages);
	const router = useRouter();

	const itemsPerPage = 5;

	const filteredMessages: MessageData[] = messages.filter((currentMessage: MessageData) => {
		const matchesSearch =
			currentMessage.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			currentMessage.author.toLowerCase().includes(searchTerm.toLowerCase());

		return matchesSearch;
	});

	const totalPages = Math.ceil(filteredMessages.length / itemsPerPage);

	const paginatedMessages = filteredMessages.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage
	);

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
		setSearchTerm(e.target.value);
		setCurrentPage(1);
	};

	const handlePageChange = (page: number): void => {
		if (page < 1 || page > totalPages) return;
		setCurrentPage(page);
	};

	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
			{/* Header */}
			
			<section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
				<div className="flex-1 content-center text-left">
					<h1 className="text-lg font-bold"> 
						Events
					</h1>
				</div>

				<div className="flex flex-1 content-center sm:justify-center md:justify-end lg:justify-end">
                    <div className="relative content-center w-90">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                        <input
							type="text"
							placeholder="Search Messages"
							value={searchTerm}
							onChange={handleSearchChange}
							className="w-full pl-10 pr-4 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 hover:bg-gray-50 focus:ring-emerald-700 focus:border-transparent"
                        />
                    </div>
				</div>
			</section>

			{/* Messages Table */}
			<div className="border border-gray-400 rounded-lg overflow-hidden">
				<table className="w-full">
					<thead className="bg-stone-100">
						<tr>
							<th className="text-left p-4 font-semibold text-black border-b border-r border-gray-400">
								Message Title
							</th>

							<th className="text-left p-4 font-semibold text-black border-b border-r border-gray-400">
								<div className="flex items-center gap-2">
									Date	
								</div>
							</th>
							
							<th className="text-left p-4 font-semibold text-black border-b border-gray-400">
								Posted by:
							</th>
						</tr>
					</thead>
					
					<tbody>
						{paginatedMessages.length > 0 ? (
							paginatedMessages.map((currentMessage: MessageData) => (
								<tr
									key={currentMessage.id}
									className="border-b border-gray-400 last:border-b-0 transition-colors"
								>
									<td className="p-4 text-black font-normal last:border-r-0 border-r border-gray-400">
										<Link href={`/student/messages/${currentMessage.id}`} className="hover:underline cursor-pointer font-normal">
											{currentMessage.title}
										</Link>
									</td>
									<td className="p-4 text-black last:border-r-0 border-r border-gray-400">{currentMessage.date}</td>
									<td className="p-4 text-black">{currentMessage.author}</td>
								</tr>
							))
						) : (
							<tr>
								<td colSpan={3} className="p-4 text-center text-gray-500">
									No messages to display.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			{/* Pagination */}
			<div className="flex items-center justify-center gap-2 mt-6">
				<button
					onClick={() => handlePageChange(currentPage - 1)}
					disabled={currentPage === 1}
					className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				>
					<ChevronLeftIcon className="w-4 h-4" />
				</button>

				{totalPages > 0
					? Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
						<button
							key={page}
							onClick={() => handlePageChange(page)}
							className={`px-4 py-2 rounded-md transition-colors ${
								currentPage === page
								? "bg-emerald-700 text-white hover:bg-green-700"
								: "text-black border border-gray-300 hover:bg-gray-50"
							}`
						}>
							{page}
						</button>
					))
				: null}

				<button
					onClick={() => handlePageChange(currentPage + 1)}
					disabled={currentPage === totalPages || totalPages === 0}
					className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				>
					<ChevronRightIcon className="w-4 h-4" />
				</button>
			</div>
		</div>	
	);
}

// Wrap the client component in a Suspense boundary
export default function MessagesPageWrapper() {
	return (
		<Suspense fallback={<div>Loading messages...</div>}>
			<MessagesContent />
		</Suspense>
	);
}
