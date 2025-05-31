
const keyDates = [
  {
    title: "Quiz 2 - Culture",
    dueDate: "Tuesday, 8 April 2024, 2:00pm",
    classInfo: "TNE80015, History",
    color: "bg-green-200",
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
  },
  {
    title: "Family History Essay",
    dueDate: "Tuesday, 15 April 2024, 23:59pm",
    classInfo: "TNE80015, History",
    color: "bg-green-200",
  },
];

export default function EventsList() {
	return (
        <>
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg m-4">
				<div className="flex-1 content-center text-left">
					<h1 className="font-bold"> 
						Timetable
					</h1>
				</div>
			</section>

            <div className = "flex flex-col lg:flex-row gap-4 m-4">
                <section className="flex flex-1 h-fit sm:h-20 lg:h-225 p-4 border border-gray-400 rounded-lg">
                    <div className="flex-1 text-left">
                        <section className="relative bg-stone-50 py-10 rounded-lg">
                                <div className="w-full max-w-9x1 mx-auto px-6 lg:px-8 overflow-x-auto">
                                    <div className="flex flex-col md:flex-row max-md:gap-3 items-center justify-between mb-5">
                                        <div className="flex items-center gap-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M17 4.50001L17 5.15001L17 4.50001ZM6.99999 4.50002L6.99999 3.85002L6.99999 4.50002ZM8.05078 14.65C8.40977 14.65 8.70078 14.359 8.70078 14C8.70078 13.641 8.40977 13.35 8.05078 13.35V14.65ZM8.00078 13.35C7.6418 13.35 7.35078 13.641 7.35078 14C7.35078 14.359 7.6418 14.65 8.00078 14.65V13.35ZM8.05078 17.65C8.40977 17.65 8.70078 17.359 8.70078 17C8.70078 16.641 8.40977 16.35 8.05078 16.35V17.65ZM8.00078 16.35C7.6418 16.35 7.35078 16.641 7.35078 17C7.35078 17.359 7.6418 17.65 8.00078 17.65V16.35ZM12.0508 14.65C12.4098 14.65 12.7008 14.359 12.7008 14C12.7008 13.641 12.4098 13.35 12.0508 13.35V14.65ZM12.0008 13.35C11.6418 13.35 11.3508 13.641 11.3508 14C11.3508 14.359 11.6418 14.65 12.0008 14.65V13.35ZM12.0508 17.65C12.4098 17.65 12.7008 17.359 12.7008 17C12.7008 16.641 12.4098 16.35 12.0508 16.35V17.65ZM12.0008 16.35C11.6418 16.35 11.3508 16.641 11.3508 17C11.3508 17.359 11.6418 17.65 12.0008 17.65V16.35ZM16.0508 14.65C16.4098 14.65 16.7008 14.359 16.7008 14C16.7008 13.641 16.4098 13.35 16.0508 13.35V14.65ZM16.0008 13.35C15.6418 13.35 15.3508 13.641 15.3508 14C15.3508 14.359 15.6418 14.65 16.0008 14.65V13.35ZM16.0508 17.65C16.4098 17.65 16.7008 17.359 16.7008 17C16.7008 16.641 16.4098 16.35 16.0508 16.35V17.65ZM16.0008 16.35C15.6418 16.35 15.3508 16.641 15.3508 17C15.3508 17.359 15.6418 17.65 16.0008 17.65V16.35ZM8.65 3C8.65 2.64101 8.35898 2.35 8 2.35C7.64102 2.35 7.35 2.64101 7.35 3H8.65ZM7.35 6C7.35 6.35899 7.64102 6.65 8 6.65C8.35898 6.65 8.65 6.35899 8.65 6H7.35ZM16.65 3C16.65 2.64101 16.359 2.35 16 2.35C15.641 2.35 15.35 2.64101 15.35 3H16.65ZM15.35 6C15.35 6.35899 15.641 6.65 16 6.65C16.359 6.65 16.65 6.35899 16.65 6H15.35ZM6.99999 5.15002L17 5.15001L17 3.85001L6.99999 3.85002L6.99999 5.15002ZM20.35 8.50001V17H21.65V8.50001H20.35ZM17 20.35H7V21.65H17V20.35ZM3.65 17V8.50002H2.35V17H3.65ZM7 20.35C6.03882 20.35 5.38332 20.3486 4.89207 20.2826C4.41952 20.2191 4.1974 20.1066 4.04541 19.9546L3.12617 20.8739C3.55996 21.3077 4.10214 21.4881 4.71885 21.571C5.31685 21.6514 6.07557 21.65 7 21.65V20.35ZM2.35 17C2.35 17.9245 2.34862 18.6832 2.42902 19.2812C2.51193 19.8979 2.69237 20.4401 3.12617 20.8739L4.04541 19.9546C3.89341 19.8026 3.78096 19.5805 3.71743 19.108C3.65138 18.6167 3.65 17.9612 3.65 17H2.35ZM20.35 17C20.35 17.9612 20.3486 18.6167 20.2826 19.108C20.219 19.5805 20.1066 19.8026 19.9546 19.9546L20.8738 20.8739C21.3076 20.4401 21.4881 19.8979 21.571 19.2812C21.6514 18.6832 21.65 17.9245 21.65 17H20.35ZM17 21.65C17.9244 21.65 18.6831 21.6514 19.2812 21.571C19.8979 21.4881 20.44 21.3077 20.8738 20.8739L19.9546 19.9546C19.8026 20.1066 19.5805 20.2191 19.1079 20.2826C18.6167 20.3486 17.9612 20.35 17 20.35V21.65ZM17 5.15001C17.9612 5.15 18.6167 5.15138 19.1079 5.21743C19.5805 5.28096 19.8026 5.39341 19.9546 5.54541L20.8738 4.62617C20.44 4.19238 19.8979 4.01194 19.2812 3.92902C18.6831 3.84862 17.9244 3.85001 17 3.85001L17 5.15001ZM21.65 8.50001C21.65 7.57557 21.6514 6.81686 21.571 6.21885C21.4881 5.60214 21.3076 5.05996 20.8738 4.62617L19.9546 5.54541C20.1066 5.6974 20.219 5.91952 20.2826 6.39207C20.3486 6.88332 20.35 7.53882 20.35 8.50001H21.65ZM6.99999 3.85002C6.07556 3.85002 5.31685 3.84865 4.71884 3.92905C4.10214 4.01196 3.55996 4.1924 3.12617 4.62619L4.04541 5.54543C4.1974 5.39344 4.41952 5.28099 4.89207 5.21745C5.38331 5.15141 6.03881 5.15002 6.99999 5.15002L6.99999 3.85002ZM3.65 8.50002C3.65 7.53884 3.65138 6.88334 3.71743 6.39209C3.78096 5.91954 3.89341 5.69743 4.04541 5.54543L3.12617 4.62619C2.69237 5.05999 2.51193 5.60217 2.42902 6.21887C2.34862 6.81688 2.35 7.57559 2.35 8.50002H3.65ZM3 10.65H21V9.35H3V10.65ZM8.05078 13.35H8.00078V14.65H8.05078V13.35ZM8.05078 16.35H8.00078V17.65H8.05078V16.35ZM12.0508 13.35H12.0008V14.65H12.0508V13.35ZM12.0508 16.35H12.0008V17.65H12.0508V16.35ZM16.0508 13.35H16.0008V14.65H16.0508V13.35ZM16.0508 16.35H16.0008V17.65H16.0508V16.35ZM7.35 3V6H8.65V3H7.35ZM15.35 3V6H16.65V3H15.35Z" fill="#111827"></path></svg>
                                            <h6 className="text-xl leading-8 font-semibold text-gray-900">Today, January 2024</h6>
                                        </div>
                                        <div className="flex items-center gap-px rounded-lg p-1">
                                            <button type="button" className="bg-green-800 text-white rounded-l-md border-r border-gray-100 py-2 hover:bg-green-900 hover:text-white px-3">
                                                <div className="flex flex-row items-center">
                                                <svg className="w-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"/></svg>
                                                <span className="mr-2">Prev</span>
                                                </div>
                                            </button>
                                            <button type="button" className="bg-green-800 text-white rounded-r-md py-2 border-l border-gray-200 hover:bg-green-900 hover:text-white px-3">
                                                <div className="flex flex-row items-center">
                                                <span className="mr-2">Next</span>
                                                <svg className="w-5 ml-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                                </div>
                                            </button>
                                        </div>
                                    </div>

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

                <section className="w-full lg:w-1/3 flex border border-gray-400 rounded-lg">
                    <div className="flex-1 content-center text-left">
                        <div className="max-w-lg mx-auto p-4">
                            <h2 className="text-2xl font-semibold mb-4">Key Dates</h2>
                        {keyDates.map((item, index) => (
                            <div key={index} className="flex items-start bg-white border border-gray-300 rounded-lg p-4 mb-3 shadow-sm">

                            <div className="w-4 h-4 mt-1 rounded-full mr-4" style={{ backgroundColor: item.color.replace("bg-", "#") }}></div>
                            <div className="flex-1">
                                <p className="font-semibold text-sm mb-1">{item.title}</p>
                                <p className="text-sm text-gray-700 mb-1"><strong>Due Date:</strong> {item.dueDate}</p>
                                <p className="text-sm text-gray-700 mb-2"><strong>Class:</strong> {item.classInfo}</p>
                                <p className="text-xs text-gray-500 leading-snug">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus viverra ultrices mi nec ornare. Sed gravida ultricies elementum. Nam dapibus scelerisque arcu, quis commodo tellus ultrices ac.</p>
                            </div>
                        </div>
                        ))}
                            <div className="text-center mt-6">
                                <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition">View More</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
