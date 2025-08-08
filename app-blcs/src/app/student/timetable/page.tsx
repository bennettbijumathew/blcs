'use client'
import Timetable from '@/components/student/timetable/timetable'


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

export default function SchoolTimetable() {
	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
                <h1 className="text-lg font-bold content-center"> 
                    Timetable
                </h1>
			</section>

        <section className="flex-1 border border-gray-400 rounded-lg">
            <div className="flex flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
               <Timetable/>
                <section className="max-h-full flex-1">
                    <div className="p-4">
                        <h2 className="text-lg font-semibold mb-4 pt-2 pb-2">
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
                    </div>
                </section>
            </div>
            </section>
        </div>
    )
}
