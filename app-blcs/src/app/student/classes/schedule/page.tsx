import { CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function EventsList() {
	return (
        <>
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 p-4 border border-gray-400 rounded-lg m-4">
				<div className="flex-1 content-center text-left">
					<h1 className="text-lg font-bold"> 
						Schedule
					</h1>
				</div>
			</section>

            <div className="flex flex-col lg:flex-row gap-4 m-4">
                <section className="flex flex-1 h-fit sm:h-20 lg:h-225 p-4 border border-gray-400 rounded-lg">
                    <div className="flex-1 text-left">
                        <section className="relative bg-stone-50 py-10 rounded-lg">
                                <div className="w-full max-w-9x1 mx-auto px-6 lg:px-8 overflow-x-auto">
                                    <div className="flex flex-col md:flex-row max-md:gap-3 items-center justify-between mb-5">
                                        <div className="flex items-center gap-4">
                                            <CalendarDaysIcon className="size-6"/>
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
                                                <p className="text-xs font-normal text-gray-900 mb-px">COS30004</p>
                                                <p className="text-xs font-semibold text-purple-600">08:00 - 09:30</p>
                                                <p className="text-xs font-semibold text-purple-600">ATC315</p>
                                            </div>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-green-600 bg-green-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">TNE80006</p>
                                                <p className="text-xs font-semibold text-green-600">08:00 - 08:55</p>
                                                <p className="text-xs font-semibold text-green-600">ATC606</p>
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
                                                <p className="text-xs font-normal text-gray-900 mb-px">COS10005</p>
                                                <p className="text-xs font-semibold text-blue-600">10:00 - 11:25</p>
                                                <p className="text-xs font-semibold text-blue-600">EN306</p>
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
                                                <p className="text-xs font-normal text-gray-900 mb-px">COS20030</p>
                                                <p className="text-xs font-semibold text-yellow-600">12:00 - 13:00</p>
                                                <p className="text-xs font-semibold text-yellow-600">EN606</p>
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
                                                <p className="text-xs font-normal text-gray-900 mb-px">ICT20013</p>
                                                <p className="text-xs font-semibold text-green-600">14:30 - 15:00</p>
                                                <p className="text-xs font-semibold text-green-600">BA201</p>
                                            </div>
                                        </div>
                                        
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100">
                                            <div className="rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
                                                <p className="text-xs font-normal text-gray-900 mb-px">WEI20002</p>
                                                <p className="text-xs font-semibold text-purple-600">14:00 - 15:45</p>
                                                <p className="text-xs font-semibold text-purple-600">BA401</p>
                                            </div>
                                        </div>
                                        
                                        
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">4 PM - 6 PM</span>
                                        </div>

                                       
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 flex items-end transition-all hover:bg-stone-100">
                                            <span className="text-xs font-semibold text-gray-400">6 PM - 8 PM</span>
                                        </div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>

                                        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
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
            </div>
        </>
    )
}
