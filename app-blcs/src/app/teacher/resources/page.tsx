'use client'

import { ArrowDownIcon, ArrowUpIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

interface Resource {
    name: string
    downloadLink: string
    lastAdded: Dayjs 
    uploaded: string
}

type SortMode = 'Recent' | 'Oldest'

const resources: Resource[] = [
    {
        name: "Maths Worksheet - Algebra Basics",
        downloadLink: "/resources/maths-algebra.pdf",
        lastAdded: dayjs().subtract(1, 'day'),
        uploaded: "Mr. Thompson",
    },
    {
        name: "English Essay Guide",
        downloadLink: "/resources/english-essay-guide.pdf",
        lastAdded: dayjs().subtract(3, 'days'),
        uploaded: "Ms. Wright",
    },
    {
        name: "Chemistry Lab Report Template",
        downloadLink: "/resources/chemistry-lab-template.docx",
        lastAdded: dayjs().subtract(7, 'days'),
        uploaded: "Dr. Patel",
    },
    {
        name: "History Timeline - WW2",
        downloadLink: "/resources/history-ww2-timeline.png",
        lastAdded: dayjs().subtract(2, 'days'),
        uploaded: "Mr. Nelson",
    },
    {
        name: "Physics Formulas Sheet",
        downloadLink: "/resources/physics-formulas.pdf",
        lastAdded: dayjs().subtract(10, 'days'),
        uploaded: "Ms. Lin",
    },
    {
        name: "Biology Classification Chart",
        downloadLink: "/resources/biology-classification.jpg",
        lastAdded: dayjs().subtract(4, 'days'),
        uploaded: "Dr. Gomez",
    },
    {
        name: "Geography Field Trip Notes",
        downloadLink: "/resources/geography-trip-notes.pdf",
        lastAdded: dayjs().subtract(5, 'days'),
        uploaded: "Mr. Hussein",
    },
    {
        name: "Drama Performance Rubric",
        downloadLink: "/resources/drama-rubric.pdf",
        lastAdded: dayjs().subtract(6, 'hours'),
        uploaded: "Ms. Jordan",
    },
    {
        name: "ICT Coding Project Template",
        downloadLink: "/resources/ict-project-template.zip",
        lastAdded: dayjs().subtract(1, 'hour'),
        uploaded: "Ms. Blake",
    }
];

const getPageAmount = (itemAmount: number, itemsPerPage: number) => {
    return Math.ceil(itemAmount / itemsPerPage); 
}

const paginatedResources = (array: Resource[], itemsPerPage: number, currentPage: number, sortMode: SortMode) => {
    array = array.sort((a: Resource, b: Resource) => {
        if (sortMode == 'Recent') {
            return a.lastAdded.diff(b.lastAdded);
        }

        else {
            return b.lastAdded.diff(a.lastAdded); 
        }
    })

    if (array.length <= itemsPerPage) {
        return array
    }

    let totalPages = getPageAmount(array.length, itemsPerPage); 

    if (currentPage > totalPages || currentPage < 0) {
        return []
    }  

    return array.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage)
}

export default function TeacherResourcesPage() {
	const [sortMode, setSortMode] = useState<SortMode>('Recent');

    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 8;

    return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
			<section className="flex items-center justify-between min-h-fit sm:min-h-20 lg:min-h-22 p-4 border border-gray-400 rounded-lg">
				<h1 className="text-lg text-left font-bold">Resources</h1>
                
                <div className="content-center relative w-full sm:w-80 lg:w-80">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />

                    <input
                        type="text"
                        placeholder="Search for Resources..."
                        className="w-full pl-10 pr-4 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    />
                </div>
			</section>

			<main className="flex flex-col flex-grow justify-between border border-gray-400 rounded-lg ">
                <table className="m-4">
                    <thead className="bg-gray-100 border border-gray-400 rounded-tr-md">
                        <tr className="">
                            <th className="text-left p-4">Resource Name</th>

                            <th className="text-left p-4">Posted by:</th>
                            
                            <th className="text-left p-4 hover:bg-gray-200">
                                <a 
                                    className="flex justify-between items-center gap-2 cursor-pointer"
                                    onClick={() => setSortMode(sortMode == 'Recent' ? 'Oldest' : 'Recent')}
                                >
                                    <p>Date</p>

                                    {sortMode == 'Recent' ? <ArrowUpIcon className="size-4"/> : <ArrowDownIcon className="size-4"/>}
                                </a>
                            </th>
                        </tr>
                    </thead>
                    
                    <tbody className="border border-gray-400 rounded-lg">  
                        {
                            paginatedResources(resources, itemsInTable, currentPage, sortMode).length > 0
                            ?
                            paginatedResources(resources, itemsInTable, currentPage, sortMode).map((resource: Resource) => (
                                <tr
                                    key={resource.name}
                                    className="w-20 border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <span>                                            
                                                {resource.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4">{resource.uploaded}</td>

                                    <td className="p-4">{resource.lastAdded.format('dddd, MMMM D, YYYY')}</td>
                                </tr>
                            ))
                            :
                            <tr>
                                <td colSpan={3} className="p-4 text-center text-gray-500">
                                    No announcements to display.
                                </td>
                            </tr>
                        }
                    </tbody>
                </table>

                <div className="flex gap-4 justify-center pb-4">
                    {
                        [...Array(getPageAmount(resources.length, itemsInTable)).keys()].map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-4 py-2 rounded-md transition-colors ${
                                    currentPage === page
                                    ? 
                                    "bg-emerald-700 text-white hover:bg-green-700"
                                    : 
                                    "text-black border border-gray-300 hover:bg-gray-50"
                                }`
                            }>
                                {page + 1}
                            </button>
                        ))
                    }
                </div>
			</main>
		</div>
	);
}
