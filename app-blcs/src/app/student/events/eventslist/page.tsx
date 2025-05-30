import Link from "next/link";
// These variables are temporary data structures that are used throughout the website.

const events = [
  { name: "Prayer", date: "Monday, 7 April 2025", consent: "No" },
  { name: "Chess Club Meet!", date: "Monday, 7 April 2025", consent: "Yes" },
  { name: "Canteen Special!", date: "Tuesday, 8 April 2025", consent: "Yes" },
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
                        <div className="absolute inset-y-0 end-3 flex items-center ps-3 pointer-events-none">
                            <svg className="block w-4 h-4 text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                            </svg>
                        </div>
                        <input type="search" id="default-search" className="block w-full p-4 ps-3 text-sm text-black border border-gray-400 rounded-lg bg-white placeholder-black focus:ring-gray-400" placeholder="Search Events" required />
                    </div>
				</div>
			</section>

            <div className="relative overflow-x-auto sm:rounded-lg mt-6 px-6">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500">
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
                            <tr key={index} className="bg-white border-b border-gray-300 hover:bg-gray-50 text-black">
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

            <button className="fixed bottom-7 left-1/2 transform -translate-x-1/2 bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl">
                1
            </button>
        </>
    )
}
