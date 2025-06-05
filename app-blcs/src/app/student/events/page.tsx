import Link from "next/link";
import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"

// These variables are temporary data structures that are used throughout the website.

const events = [
	{ name: 'Orientation Day', date: 'Saturday, 1 February 2025', consent: "Yes" },
	{ name: 'Hackathon', date: 'Saturday, 15 March 2025', consent: "No" },
	{ name: 'Career Fair', date: 'Thursday, 10 April 2025', consent: "Yes" },
	{ name: 'Guest Lecture: AI in Industry', date: 'Monday, 5 May 2025', consent: "Yes" },
	{ name: 'Team Building Workshop', date: 'Friday, 20 June 2025', consent: "No" },
	{ name: 'Semester Break Trip', date: 'Tuesday, 1 July 2025', consent: "Yes" },
	{ name: 'Guest Lecture', date: 'Monday, 22 May 2025', consent: "Yes" },
	{ name: 'Tech Expo', date: 'Friday, 22 August 2025', consent: "Yes" },
	{ name: 'Exam Prep Seminar', date: 'Wednesday, 10 September 2025', consent: "No" },
];  

export default function EventsList() {
	return (
        <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
            {/* Header */}
			<section className="flex flex-col sm:flex-row lg:flex-row space-between h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
				<div className="flex-1 content-center text-left">
					<h1 className="text-lg font-bold pb-2 sm:pb-0 lg:pb-0"> 
						Events
					</h1>
				</div>

				<div className="flex flex-1 content-center justify-start sm:justify-end lg:justify-end">
                    <div className="relative content-center w-90">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search Events"
                            className="w-full pl-10 pr-4 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
                        />
                    </div>
				</div>
			</section>

            <div className="border border-gray-400 rounded-lg relative overflow-x-auto">
                <table className="w-full text-left text-gray-500 rounded-lg">
                    <thead className="text-black bg-stone-100">
                        <tr>
                            <th scope="col" className="p-4 border-r border-b border-gray-400">
                                Event Name
                            </th>
                            <th scope="col" className="p-4 border-r border-b border-gray-400">
                                Date
                            </th>
                            <th scope="col" className="p-4 border-b border-gray-400">
                                Consent
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((row, index) => (
                            <tr key={index} className="border-b last:border-b-0 border-gray-400 text-black">
                                <th scope="row" className="p-4 whitespace-nowrap border-r h-full border-gray-400">
                                    <Link href={`/student/events/1`} className="hover:underline cursor-pointer font-normal">
                                        {row.name}
                                    </Link>
                                </th>
                                
                                <td className="p-4 border-r border-gray-400">
                                    {row.date}
                                </td>

                                <td className={`p-4 border-gray-400 ${row.consent === "Yes" ? "bg-green-200" : row.consent === "No" ? "bg-red-200" : ""}`}>
                                    {row.consent}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
				<button 
                    disabled
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
					<ChevronLeftIcon className="w-4 h-4" />
				</button>

                <button className="px-4 py-2 rounded-md transition-colors bg-emerald-700 text-white hover:bg-green-700">
                    1
                </button>

				<button 
                    disabled    
                    className="p-3 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
					<ChevronRightIcon className="w-4 h-4" />
				</button>
			</div>

        </div>
    )
}
