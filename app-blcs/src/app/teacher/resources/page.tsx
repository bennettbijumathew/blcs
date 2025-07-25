'use client'

import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

// Interfaces used throughout the code.
type SortMode = 'Recent' | 'Oldest'

interface Resource {
    id: string
    name: string
    downloadLink: string
    lastAdded: Dayjs 
    uploader: string
}


// Temporary variables that are used through out the code.
const resources: Resource[] = [
    {
        id: '1',
        name: "Maths Worksheet - Algebra Basics",
        downloadLink: "/resources/maths-algebra.pdf",
        lastAdded: dayjs().subtract(1, 'day'),
        uploader: "Mr. Thompson",
    },
    {
        id: '2',
        name: "English Essay Guide",
        downloadLink: "/resources/english-essay-guide.pdf",
        lastAdded: dayjs().subtract(3, 'days'),
        uploader: "Ms. Wright",
    },
    {
        id: '3',
        name: "Chemistry Lab Report Template",
        downloadLink: "/resources/chemistry-lab-template.docx",
        lastAdded: dayjs().subtract(7, 'days'),
        uploader: "Dr. Patel",
    },
    {
        id: '4',
        name: "History Timeline - WW2",
        downloadLink: "/resources/history-ww2-timeline.png",
        lastAdded: dayjs().subtract(2, 'days'),
        uploader: "Mr. Nelson",
    },
    {
        id: '5',
        name: "Physics Formulas Sheet",
        downloadLink: "/resources/physics-formulas.pdf",
        lastAdded: dayjs().subtract(10, 'days'),
        uploader: "Ms. Lin",
    },
    {
        id: '6',
        name: "Biology Classification Chart",
        downloadLink: "/resources/biology-classification.jpg",
        lastAdded: dayjs().subtract(4, 'days'),
        uploader: "Dr. Gomez",
    },
    {
        id: '7',
        name: "Geography Field Trip Notes",
        downloadLink: "/resources/geography-trip-notes.pdf",
        lastAdded: dayjs().subtract(5, 'days'),
        uploader: "Mr. Hussein",
    },
    {
        id: '8',
        name: "Drama Performance Rubric",
        downloadLink: "/resources/drama-rubric.pdf",
        lastAdded: dayjs().subtract(6, 'hours'),
        uploader: "Ms. Jordan",
    },
    {
        id: '9',
        name: "ICT Coding Project Template",
        downloadLink: "/resources/ict-project-template.zip",
        lastAdded: dayjs().subtract(1, 'hour'),
        uploader: "Ms. Blake",
    }
];

// This function is used to get the page amount for the pagination table. 
const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage); 
}

// This function is used to get pagniated verison of the resources array.
const paginatedResources = (array: Resource[], itemsPerPage: number, currentPage: number, sortMode: SortMode) => {
    array = array.sort((a: Resource, b: Resource) => {
        // Sorts the array into items that have the most recent date at the top. 
        if (sortMode == 'Recent') {
            return a.lastAdded.diff(b.lastAdded);
        }

        // Sorts the array into items that have a further date at the top. 
        else {
            return b.lastAdded.diff(a.lastAdded); 
        }
    })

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
    const [resourcesArray, setResourcesArray] = useState<Resource[]>(resources)
	const [sortMode, setSortMode] = useState<SortMode>('Recent');

    // Variables for the search input. 
    const [searchInput, setSearchInput] = useState<string>('')

    // Variables for the pagination of the resource table.
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 5;

    return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<section className="flex flex-col sm:flex-row items-center justify-between min-h-fit sm:min-h-20 lg:min-h-22 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg text-left font-bold">Resources</h1>
                
                <div className="content-center relative w-full sm:w-80">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />

                    <input
                        type="text"
                        placeholder="Search for Resources..."
                        className="w-full mt-2 sm:mt-0 pl-10 pr-4 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                        value={searchInput}
                        onChange={(e) => {
                            // Sets the search input and changes the resources array to find similar items to the search input. 
                            setSearchInput(e.target.value)
                            setResourcesArray(resources.filter((resource) => resource.name.toLowerCase().includes(e.target.value.toLowerCase()) == true))
                        }}
                    />
                </div>
			</section>

			<main className="flex flex-col flex-grow justify-between border border-gray-400 rounded-lg p-4">
                <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
                    <table className="w-full">
                        <thead className="bg-gray-100 border-b border-gray-300">
                            <tr>
                                <th className="text-left p-2 px-4">Resource Name</th>
                                <th className="text-left p-2 px-4 w-60">Posted by:</th>
                                
                                <th className="text-left p-2 px-4 w-80 hover:bg-gray-200">
                                    <a 
                                        className="flex justify-between items-center gap-2 cursor-pointer"
                                        onClick={() => setSortMode(sortMode == 'Recent' ? 'Oldest' : 'Recent')}
                                    >
                                        <p>Date</p>

                                        {sortMode == 'Recent' ? <ArrowUpIcon className="size-4"/> : <ArrowDownIcon className="size-4"/>}
                                    </a>
                                </th>

                                <th className="text-left p-2 px-4 w-60">Download</th>
                            </tr>
                        </thead>
                        
                        <tbody>  
                            {
                                paginatedResources(resourcesArray, itemsInTable, currentPage, sortMode).length > 0
                                ?
                                // If the items in the pagniated resources are greater than 0, show the full table 
                                paginatedResources(resourcesArray, itemsInTable, currentPage, sortMode).map((resource) => (
                                    <tr
                                        key={resource.name}
                                        className="w-20 border-gray-100 hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="p-4">{resource.name}</td>

                                        <td className="p-4">{resource.uploader}</td>
                                        <td className="p-4">{resource.lastAdded.format('dddd, MMMM D, YYYY')}</td>

                                        <td className="p-4">
                                            <a 
                                                href="" 
                                                className="text-blue-700 decoration-solid underline"
                                                aria-disabled
                                            > 
                                                Link 
                                            </a>
                                        </td>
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
                        [...Array(getPageAmount(resourcesArray.length, itemsInTable)).keys()].map((page) => (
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
                        disabled={currentPage + 1 === getPageAmount(resourcesArray.length, itemsInTable) || getPageAmount(resourcesArray.length, itemsInTable) === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>
			</main>
		</div>
	);
}
