'use client'

import dayjs, { Dayjs } from "dayjs";
import Link from "next/link";
import { useState, useEffect } from "react";

interface Resource {
    id: string
    name: string
    downloadLink: string
    lastAdded: Dayjs
}

export default function HomeResourcesView() {
    const [resources, setResources] = useState<Resource[]>([]);

    const fetchResources = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? 'http://localhost:3000'}/teacher/resources`);
            
            if (!response.ok) {
                console.error('Fetch failed:', response.status);
                return;
            }
            
            const data = await response.json();
            const resources = data.map((item: { id: string; name: string; downloadLink: string; lastAdded: string }) => ({
                ...item,
                lastAdded: dayjs(item.lastAdded)
            }));
            setResources(resources.slice(0, 5)); // Show only first 5 resources
        } catch (error) {
            console.error('Failed to fetch resources:', error);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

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
								{resource.lastAdded.format('dddd, MMMM D, YYYY')}
							</p>
						</div>

                        <a 
                            href={resource.downloadLink} 
                            className="text-blue-700 decoration-solid underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        > 
                            Download 
                        </a>
					</div>
				))}    
            </div>
		</>
	)
}