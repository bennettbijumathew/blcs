'use client'

import PageHeader from "@/components/teacher/page/header";
import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import dayjs, { Dayjs } from "dayjs";
import { useState, useEffect } from "react";

// Interfaces used throughout the code.
type SortMode = 'Recent' | 'Oldest'

interface Resource {
    id: string
    name: string
    downloadLink: string
    lastAdded: Dayjs
}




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
    const [resourcesArray, setResourcesArray] = useState<Resource[]>([])
    const [filteredResources, setFilteredResources] = useState<Resource[]>([])
	const [sortMode, setSortMode] = useState<SortMode>('Recent');

    // Variables for the search input. 
    const [searchInput, setSearchInput] = useState<string>('')

    // Variables for the pagination of the resource table.
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsInTable: number = 5;
    
    // Variables for file upload modal
    const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState<boolean>(false);
    
    const fetchResources = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? 'http://localhost:3000'}/teacher/resources`);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Fetch failed:', response.status, errorText);
                return;
            }
            
            const data = await response.json();
            const resources = data.map((item: { id: string; name: string; downloadLink: string; lastAdded: string }) => ({
                ...item,
                lastAdded: dayjs(item.lastAdded)
            }));
            setResourcesArray(resources);
            setFilteredResources(resources);
        } catch (error) {
            console.error('Failed to fetch resources:', error);
        }
    };

    const handleFileUpload = async () => {
        if (!selectedFile) return;
        
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', selectedFile);
            
            const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/resources/upload`, {
                method: 'POST',
                body: formData
            });
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Upload failed:', response.status, errorText);
                throw new Error(`Upload failed: ${response.status}`);
            }
            
            await fetchResources();
            setShowUploadModal(false);
            setSelectedFile(null);
        } catch (error) {
            console.error('Upload failed:', error);
        } finally {
            setUploading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    return (
		<div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
			{/* This section is the welcome header */}
            <PageHeader title="Resources">
                <div className="flex gap-3 items-center">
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
                                setFilteredResources(resourcesArray.filter((resource) => resource.name.toLowerCase().includes(e.target.value.toLowerCase()) == true))
                            }}
                        />
                    </div>
                    
                    <button 
                        className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md transition-colors whitespace-nowrap"
                        onClick={() => setShowUploadModal(true)}
                    >
                        Create Resource
                    </button>
                </div>
            </PageHeader>

			<main className="flex flex-col flex-grow justify-between border border-gray-400 rounded-lg p-4">
                <div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
                    <table className="w-full">
                        <thead className="bg-gray-100 border-b border-gray-300">
                            <tr>
                                <th className="text-left p-2 px-4">Resource Name</th>
                                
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
                                paginatedResources(filteredResources, itemsInTable, currentPage, sortMode).length > 0
                                ?
                                // If the items in the pagniated resources are greater than 0, show the full table 
                                paginatedResources(filteredResources, itemsInTable, currentPage, sortMode).map((resource) => (
                                    <tr
                                        key={resource.name}
                                        className="w-20 border-gray-100 hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="p-4">{resource.name}</td>
                                        <td className="p-4">{resource.lastAdded.format('dddd, MMMM D, YYYY')}</td>

                                        <td className="p-4">
                                            <a 
                                                href={resource.downloadLink} 
                                                className="text-blue-700 decoration-solid underline"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            > 
                                                Download 
                                            </a>
                                        </td>
                                    </tr>
                                ))
                                :
                                // If the items are less than 0, show an indicator of an empty table. 
                                <tr>
                                    <td colSpan={3} className="p-4 text-center text-gray-500">
                                        No resources to display.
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
                        [...Array(getPageAmount(filteredResources.length, itemsInTable)).keys()].map((page) => (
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
                        disabled={currentPage + 1 === getPageAmount(filteredResources.length, itemsInTable) || getPageAmount(filteredResources.length, itemsInTable) === 0}
                        className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>
			</main>
			
			{/* Upload Modal */}
			{showUploadModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
					<div className="bg-white rounded-lg p-6 w-96">
						<h3 className="text-lg font-semibold mb-4">Upload Resource</h3>
						
						<input
							type="file"
							accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip"
							onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
							className="w-full mb-4 p-2 border border-gray-300 rounded-md"
						/>
						
						<div className="flex gap-3 justify-end">
							<button
								onClick={() => {
									setShowUploadModal(false);
									setSelectedFile(null);
								}}
								className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
							>
								Cancel
							</button>
							<button
								onClick={handleFileUpload}
								disabled={!selectedFile || uploading}
								className="px-4 py-2 bg-green-700 text-white rounded-md hover:bg-green-800 disabled:opacity-50"
							>
								{uploading ? 'Uploading...' : 'Upload'}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
