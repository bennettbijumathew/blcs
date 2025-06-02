import Link from "next/link";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"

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
	{ name: 'Open Day', date: 'Sunday, 5 October 2025', consent: "Yes" },
	{ name: 'Seminar', date: 'Wednesday, 10 October 2025', consent: "No" },
	{ name: 'End of Year Party', date: 'Sunday, 30 November 2025', consent: "Yes" }
];  

export default function EventsList() {
	return (
        <>
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5 p-4 border border-gray-400 rounded-lg">
				<div className="flex-1 content-center text-left">
					<h1 className="font-bold"> 
						Events
					</h1>
				</div>
				<div className="flex-1 content-center text-right">
                    <div className="relative w-full max-w-xs ml-auto">
                        {/* Joshua */}
                        <div className="relative w-80">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search Events"
                                className="w-full pl-10 pr-4 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                            />
                        </div>
                    </div>
				</div>
			</section>

            <div className="border-1 border-gray-400 rounded-lg relative overflow-x-auto mb-0 m-3 sm:mb-0 sm:m-4 lg:mb-0 lg:m-5">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 rounded-lg">
                    <thead className="text-xs text-black uppercase bg-gray-90">
                        <tr>
                            <th scope="col" className="px-6 py-3 border-r border-gray-300">
                                Event Name
                            </th>
                            <th scope="col" className="px-6 py-3 border-r border-gray-300">
                                Date
                            </th>
                            <th scope="col" className="px-6 py-3 border-r border-gray-300">
                                Consent
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((row, index) => (
                            <tr key={index} className="border-b border-gray-300 hover:bg-gray-50 text-black">
                                <th scope="row" className="px-6 py-4 font-medium text-black whitespace-nowrap border-r border-gray-300">
                                    <Link href={`/student/events/eventpage?name=${encodeURIComponent(row.name)}&consent=${encodeURIComponent(row.consent)}`} className="hover:underline cursor-pointer">
                                        {row.name}
                                    </Link>
                                </th>
                                
                                <td className="px-6 py-4 border-r border-gray-300">
                                    {row.date}
                                </td>

                                <td className={`px-6 py-4 border-r border-gray-300 ${row.consent === "Yes" ? "bg-green-200" : row.consent === "No" ? "bg-red-200" : ""}`}>
                                    {row.consent}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <button className="fixed bottom-7 left-1/2 transform -translate-x-1/2 bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl">
                    1
                </button>
            </div>
        </>
    )
}
