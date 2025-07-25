'use client'

import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";
import { redirect, RedirectType } from "next/navigation";
import { useState } from "react";

// Interfaces used throughout the code.
type SortMode = 'Recent' | 'Oldest'

interface Message {
	id: number
	title: string
	date: Dayjs 
	author: string
}

const messages: Message[] = [ 
	{
		id: 0,
		title: "Prayer",
        date: dayjs().subtract(4, 'days'),
		author: "Kevin Knowles"
	},
	{
		id: 1,
		title: "Chess Club Meet!",
        date: dayjs().subtract(3, 'days'),
		author: "Zach Edey"
	},
	{
		id: 2,
		title: "Canteen Special!",
        date: dayjs().subtract(2, 'days'),
		author: "Joseph Dane"
	},
	{
		id: 3,
		title: "Dance Practice on Friday",
        date: dayjs().subtract(1, 'days'),
		author: "Lorry Gaine"
	},
	{
		id: 4,
		title: "Parent Teacher Conference",
        date: dayjs(),
		author: "Clark Kent"
	},
	{
		id: 5,
		title: "School Holiday Dates",
        date: dayjs().add(1, 'days'),
		author: "Bruce Wayne"
	},
	{
		id: 6,
		title: "Basketball Team",
        date: dayjs().add(2, 'days'),
		author: "Markelle Fultz"
	},
	{
		id: 7,
		title: "Dance",
        date: dayjs().add(3, 'days'),
		author: "Maria Lane"
	},
	{
		id: 8,
		title: "Casting for the 'The New Dawn' play",
        date: dayjs().add(4, 'days'),
		author: "Sandra Mathew"
	},
	{
		id: 9,
		title: "Math Assignment Due",
        date: dayjs().add(5, 'days'),
		author: "John Smith"
	}
];

// This function is used to get the page amount for the pagination table. 
const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage); 
}

const getSortedMessages = (intialArray: Message[], sortMode: SortMode) => {
    const array = intialArray.sort((a: Message, b: Message) => {
        // Sorts the array into items that have the most recent date at the top. 
        if (sortMode == 'Recent') {
            return a.date.diff(b.date);
        }
    
        // Sorts the array into items that have a further date at the top. 
        else {
            return b.date.diff(a.date); 
        }
    })

    return array
}

// This function is used to get pagniated verison of the messages array.
const getPaginatedMessages = (intialArray: Message[], itemsPerPage: number, currentPage: number, sortMode: SortMode) => {
    const array = getSortedMessages(intialArray, sortMode)

    // Returns the array in its current form if there are more item slots than resource items.
    if (itemsPerPage >= array.length) {
        return array
    }

    // Returns an empty array, if the currentPage is outside the range of the page amount.
    if (currentPage > getPageAmount(array.length, itemsPerPage) || currentPage < 0) {
        return []
    }  
    
    // Returns a slice of array, that holds the items in the current page 
    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage)
}

export default function TeacherResourcesPage() {
    const [messagesArray, setMessagesArray] = useState<Message[]>(messages)
	const [sortMode, setSortMode] = useState<SortMode>('Recent');

    // Variables for the pagination of the resource table.
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 5;

    return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<section className="flex flex-col sm:flex-row items-center justify-between min-h-fit sm:min-h-20 lg:min-h-22 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg text-left font-bold">Messages</h1>
                
                <div className="content-center relative w-full sm:w-80">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />

                    <input
                        type="text"
                        placeholder="Search for Messages..."
                        className="w-full mt-2 sm:mt-0 pl-10 pr-4 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                        onChange={(e) => {
                            setCurrentPage(0);

                            setMessagesArray(messages.filter((message) => 
                                // Sets array to items that are similar in author name or message title
                                message.title.toLowerCase().includes(e.target.value.toLowerCase()) == true
                                ||
                                message.author.toLowerCase().includes(e.target.value.toLowerCase()) == true
                            ));
                        }}
                    />
                </div>
			</section>

			<main className="flex flex-col flex-grow justify-between border border-gray-400 rounded-lg p-4">
                <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
                    <table className="w-full">
                        <thead className="bg-gray-100 border-b border-gray-300">
                            <tr>
                                <th className="text-left p-2 px-4">Message Title</th>
                                <th className="text-left p-2 px-4 w-60 sm:w-100 hover:bg-gray-200">
                                    <a 
                                        className="flex justify-between items-center gap-2 cursor-pointer"
                                        onClick={() => setSortMode(sortMode == 'Recent' ? 'Oldest' : 'Recent')}
                                    >
                                        <p>Date</p>

                                        {sortMode == 'Recent' ? <ArrowUpIcon className="size-4"/> : <ArrowDownIcon className="size-4"/>}
                                    </a>
                                </th>

                                <th className="text-left p-2 px-4 w-40 sm:w-100">Posted by:</th>
                            </tr>
                        </thead>
                        
                        <tbody>  
                            {
                                getPaginatedMessages(messagesArray, itemsInTable, currentPage, sortMode).length > 0
                                ?
                                // If the items in the pagniated resources are greater than 0, show the full table 
                                getPaginatedMessages(messagesArray, itemsInTable, currentPage, sortMode).map((message) => (
                                    <tr
                                        key={message.title}
                                        className="w-20 border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                                        onClick={() => redirect(`/teacher/messages/${message.id}`, RedirectType.push)}
                                    >
                                        <td className="p-4">{message.title}</td>
                                        <td className="p-4">{message.date.format('dddd, MMMM D, YYYY')}</td>
                                        <td className="p-4">{message.author}</td>
                                    </tr>
                                ))
                                :
                                // If the items are less than 0, show an indicator of an empty table. 
                                <tr>
                                    <td colSpan={4} className="p-4 text-center text-gray-500">
                                        No announcements to display.
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>

                <div className="flex gap-4 justify-center pb-4 mt-3 sm:mt-4 lg:mt-5">
                    <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeftIcon className="w-4 h-4" />
                    </button>

                    {
                        // Gets the page amount, and turns it into an array (ie. 4 -> [0, 1, 2, 3, 4])
                        [...Array(getPageAmount(messagesArray.length, itemsInTable)).keys()].map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                                    currentPage === page
                                    ? 
                                    "bg-emerald-700 text-white hover:bg-green-800"
                                    : 
                                    "text-black border border-gray-300 hover:bg-gray-50"
                                }`
                            }>
                                {page + 1}
                            </button>
                        ))
                    }

                    <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage + 1 === getPageAmount(messagesArray.length, itemsInTable) || getPageAmount(messagesArray.length, itemsInTable) === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>
			</main>
		</div>
	);
}
