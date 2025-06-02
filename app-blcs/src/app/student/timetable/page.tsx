import { ArrowLeftIcon, ArrowRightIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

const keyDates = [
  {
    title: "Quiz 2 - Culture",
    dueDate: "Tuesday, 8 April 2024, 2:00pm",
    classInfo: "TNE80015, History",
    color: "bg-green-300",
  },
  {
    title: "Dance Practice",
    dueDate: "Wednesday, 9 April 2024, 11:00am - 12:00pm",
    classInfo: "EN207",
    color: "bg-red-200",
  },
  {
    title: "Dance",
    dueDate: "Sunday, 13 April 2024, 8:30am - 10:00am",
    classInfo: "Theater",
    color: "bg-red-200",
  },
  {
    title: "Assignment 1 - Alphabets",
    dueDate: "Sunday, 13 April 2024, 23:59pm",
    classInfo: "COS30017, Language Basics",
    color: "bg-green-200",
  }
];

export default function EventsList() {
	return (
        <>
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg mb-3 sm:mb-4 lg:mb-5">
                <h1 className="font-bold content-center"> 
                    Timetable
                </h1>
			</section>

            <div className="flex flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
                <section className="flex flex-2 h-fit border border-gray-400 rounded-lg">
                    <div className="flex-1 text-left">
                        <section className="relative bg-stone-50 pt-4 md:pt-5 lg:pt-6 pb-4 md:pb-5 lg:pb-6 rounded-lg">
                                <div className="w-full max-w-9x1 mx-auto px-6 lg:px-8 overflow-x-auto">
                                    <div className="flex flex-col md:flex-row items-center justify-between mb-5">
                                        {/* Timetable Header */}
                                        <div className="flex items-center gap-4">
                                            <CalendarDaysIcon className="size-6"/>
                                            
                                            <h2 className="text-lg leading-8 font-semibold text-gray-900">Today, January 2024</h2>
                                        </div>

                                        {/* Timetable - Date Changer */}
                                        <div className="flex items-center gap-px rounded-lg p-1">
                                            <button type="button" className="bg-green-800 text-white rounded-l-md border-r border-gray-100 py-2 hover:bg-green-900 hover:text-white px-3">
                                                <div className="flex flex-row items-center">
                                                    <ArrowLeftIcon className="size-5 mr-2"/>
                                                    <span className="">Prev</span>
                                                </div>
                                            </button>

                                            <button type="button" className="bg-green-800 text-white rounded-r-md py-2 border-l border-gray-200 hover:bg-green-900 hover:text-white px-3">
                                                <div className="flex flex-row items-center">
                                                    <span>Next</span>
                                                    <ArrowRightIcon className="size-5 ml-2"/>
                                                </div>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Dates Row */}
                                    <div className=" relative">
                                        <div className="grid grid-cols-8 border-t border-gray-200 sticky top-0 left-0 w-full">
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900"></div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 6</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 7</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 8</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-green-700">Jan 9</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 10</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 11</div>
                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 12</div>
                                    </div>

                                    <div className="hidden grid-cols-8 sm:grid w-full overflow-x-auto">
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">8 AM - 10 AM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Pickup the grandmother</p>
                                                <p className="text-xs font-semibold text-purple-600">08:00 - 09:30</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-green-600 bg-green-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Workout and Yoga Session</p>
                                                <p className="text-xs font-semibold text-green-600">08:00 - 08:55</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                    
                        
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">10 AM - 12 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-blue-600 bg-blue-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Project Task Review</p>
                                                <p className="text-xs font-semibold text-blue-600">10:00 - 11:25</p>
                                            </div>
                                        </div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                
                                
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">12 PM - 2 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-yellow-600 bg-yellow-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Breakfast with Dhruv Patel</p>
                                                <p className="text-xs font-semibold text-yellow-600">12:00 - 13:00</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">2 PM - 4 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-green-600 bg-green-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Dancing Zumba class</p>
                                                <p className="text-xs font-semibold text-green-600">14:30 - 15:00</p>
                                            </div>
                                        </div>
                                        
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Doctor’s Appointment for Mother</p>
                                                <p className="text-xs font-semibold text-purple-600">14:00 - 15:45</p>
                                            </div>
                                        </div>
                                        
                                        
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">4 PM - 6 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-blue-600 bg-blue-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Daily Standup Meeting</p>
                                                <p className="text-xs font-semibold text-blue-600">16:00 - 17:00</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-yellow-600 bg-yellow-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">School Friend’s Birthday Party</p>
                                                <p className="text-xs font-semibold text-yellow-600">16:00 - 17:45</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">6 PM - 8 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-blue-600 bg-blue-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">Meeting with Project Manager </p>
                                                <p className="text-xs font-semibold text-blue-600">18:00 - 19:30</p>
                                            </div>
                                        </div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                    </div>
                                <div className="flex sm:hidden border-t border-gray-200 items-center w-full">
                                    <div className="flex flex-col">
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">08:00 am</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">09:00 am</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">10:00 am</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">11:00 am</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">12:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">1:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">2:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">3:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">4:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">5:00 pm</div>
                                        <div className="w-20 h-20 p-2 flex items-end text-xs font-semibold text-gray-400 border-b border-r border-gray-200">6:00 pm</div>
                                    </div>
                                    <div className="grid grid-cols-1 w-full"></div>
                                </div>
                            </div>
                        </div>
                    </section>               
                </div>
            </section>

                <section className="h-full flex-1 flex border border-gray-400 rounded-lg">
                    <div className="flex-1 text-left">
                        <div className="p-4">
                            <h2 className="text-lg font-semibold mb-4">
                                Key Dates
                            </h2>

                            {keyDates.map((item, index) => (
                                <div 
                                    key={index} 
                                    className="flex border border-gray-400 rounded-lg p-3 mb-3"
                                >
                                    <div className={`w-10 h-10 mt-1 rounded-full mr-4 ${item.color}`}/>

                                    <div className="flex-1">
                                        <p className="font-semibold text-md">
                                            {item.title}
                                        </p>

                                        <div className="text-sm text-gray-700">
                                            <span className="font-semibold"> Due Date: </span> 
                                            {item.dueDate}
                                        </div>

                                        <div className="text-sm text-gray-700 mb-1">
                                            <span className="font-semibold"> Class: </span> 
                                            {item.classInfo}
                                        </div>

                                        <p className="text-sm text-gray-700 leading-snug">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus viverra ultrices mi nec ornare. Sed gravida ultricies elementum. Nam dapibus scelerisque arcu, quis commodo tellus ultrices ac.
                                        </p>
                                    </div>
                                </div>
                            ))}

                            <div className="text-center">
                                <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition">View More</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
