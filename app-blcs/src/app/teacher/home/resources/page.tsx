"use client"

import dayjs, { Dayjs } from "dayjs";
import Link from "next/link";
import { useState } from "react";

// Interfaces used throughout the code.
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

// This is the resources component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeResourcesView() {
	return (
		<> 
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Resources
				</h1>

				<Link 
					href="/teacher/resources" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

			{/* List of Resources - For each resource, a small amount of info is shown on the page. */}
            <div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
                {resources.map((resource) => (
					<div 
						key={resource.id}
                        className="flex justify-between items-center max-h-30 mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors"
					>
						<div>
							<h2 className="text-md font-bold"> 
								{resource.name} 
							</h2>

							<p className="text-sm overflow-hidden text-ellipsis"> 
								{resource.uploader}, {resource.lastAdded.format('dddd, MMMM D, YYYY')}
							</p>
						</div>

                        <a 
                            href="" 
                            className="text-blue-700 decoration-solid underline"
                            aria-disabled
                        > 
                            Link 
                        </a>
					</div>
				))}    
            </div>
		</>
	)
}