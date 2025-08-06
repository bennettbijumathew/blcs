'use client'

import { ArrowLeftIcon, ArrowRightIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function ClassSchedule() {
    return (
        <div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 min-h-screen w-full">

            <div className="flex-1">
                {/* Welcome Bar */} 
                <section className="flex h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
                    <div className="flex-1 content-center text-left">
                        <h1 className="text-lg font-bold"> 
                            Schedule
                        </h1>
                    </div>
                </section>

                <section className="flex flex-2 h-fit border border-gray-400 rounded-lg">
                        <div className="flex-1 text-left">
                                <section className="relative pt-4 sm:pt-5 lg:pt-6 pb-4 sm:pb-5 lg:pb-6 rounded-lg">
                                        <div className="w-full max-w-9x1 mx-auto px-6 lg:px-8 overflow-x-auto">
                                                <div className="flex flex-col sm:flex-row items-center justify-between mb-5">
                                                        {/* Timetable Header */}
                                                        <div className="flex items-center gap-4">
                                                                <CalendarDaysIcon className="size-6"/>
                                                                
                                                                <h2 className="text-lg leading-8 font-semibold text-gray-900">
                                                                        Today, January 2024
                                                                </h2>
                                                        </div>

                                                        {/* Timetable - Date Changer */}
                                                        <div className="flex items-center gap-px rounded-lg p-1">
                                                                <button type="button" className="bg-green-800 text-white rounded-l-md border-r border-gray-400 py-2 hover:bg-green-900 hover:text-white px-3">
                                                                        <div className="flex flex-row items-center">
                                                                                <ArrowLeftIcon className="size-5"/>
                                                                        </div>
                                                                </button>

                                                                <button type="button" className="bg-green-800 text-white rounded-r-md py-2 border-l border-gray-300 hover:bg-green-900 hover:text-white px-3">
                                                                        <div className="flex flex-row items-center">
                                                                                <ArrowRightIcon className="size-5"/>
                                                                        </div>
                                                                </button>
                                                        </div>
                                                </div>

                                                {/* Dates Row */}
                                                <div className=" relative">
                                                        <div className="grid grid-cols-8 border-t border-gray-300 sticky top-0 left-0 w-full">
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900"></div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 6</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 7</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 8</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-green-700">Jan 9</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 10</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 11</div>
                                                        <div className="p-3.5 flex items-center justify-center text-sm font-medium text-gray-900">Jan 12</div>
                                                        </div>

                                                        {/* Date Time Slots */}
                                                        <div className="grid-cols-8 sm:grid w-full overflow-x-auto">
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">8 AM - 10 AM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">COS30004</p>
                                                                                <p className="text-xs font-semibold text-purple-600">08:00 - 09:30</p>
                                                                                <p className="text-xs font-semibold text-purple-600">ATC315</p>
                                                                        </div>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-green-600 bg-green-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">TNE80006</p>
                                                                                <p className="text-xs font-semibold text-green-600">08:00 - 08:55</p>
                                                                                <p className="text-xs font-semibold text-green-600">ATC606</p>
                                                                        </div>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                        
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">10 AM - 12 PM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-blue-600 bg-blue-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">COS10005</p>
                                                                                <p className="text-xs font-semibold text-blue-600">10:00 - 11:25</p>
                                                                                <p className="text-xs font-semibold text-blue-600">EN306</p>
                                                                        </div>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                        
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">12 PM - 2 PM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-yellow-600 bg-yellow-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">COS20030</p>
                                                                                <p className="text-xs font-semibold text-yellow-600">12:00 - 13:00</p>
                                                                                <p className="text-xs font-semibold text-yellow-600">EN606</p>
                                                                        </div>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                        
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">2 PM - 4 PM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-green-600 bg-green-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">ICT20013</p>
                                                                                <p className="text-xs font-semibold text-green-600">14:30 - 15:00</p>
                                                                                <p className="text-xs font-semibold text-green-600">BA201</p>
                                                                        </div>
                                                                </div>
                                                                
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100">
                                                                        <div className="rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
                                                                                <p className="text-xs font-normal text-gray-900 mb-px">WEI20002</p>
                                                                                <p className="text-xs font-semibold text-purple-600">14:00 - 15:45</p>
                                                                                <p className="text-xs font-semibold text-purple-600">BA401</p>
                                                                        </div>
                                                                </div>
                                                                
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">4 PM - 6 PM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                        
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 flex items-end transition-all hover:bg-stone-100">
                                                                        <span className="text-xs font-semibold text-gray-500">6 PM - 8 PM</span>
                                                                </div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>

                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                                <div className="h-32 lg:h-28 p-0.5 sm:p-3.5 border-t border-r border-gray-300 transition-all hover:bg-stone-100"></div>
                                                        </div>
                                                </div>
                                        </div>
                                </section>          
                        </div>
                </section>
            </div>
        </div>
    )
}
