<<<<<<< HEAD
// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";
=======
// 'use client'
// import Timetable from '@/components/student/timetable/timetable'
>>>>>>> announcements-backend

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../interfaces/event"
import dayjs from 'dayjs';

<<<<<<< HEAD
=======
// const keyDates = [
//   {
//     title: "Quiz 2 - Culture",
//     dueDate: "Tuesday, 8 April 2024, 2:00pm",
//     classInfo: "TNE80015, History",
//     color: "bg-green-300",
//   },
//   {
//     title: "Dance Practice",
//     dueDate: "Wednesday, 9 April 2024, 11:00am - 12:00pm",
//     classInfo: "EN207",
//     color: "bg-red-200",
//   },
//   {
//     title: "Dance",
//     dueDate: "Sunday, 13 April 2024, 8:30am - 10:00am",
//     classInfo: "Theater",
//     color: "bg-red-200",
//   },
//   {
//     title: "Assignment 1 - Alphabets",
//     dueDate: "Sunday, 13 April 2024, 23:59pm",
//     classInfo: "COS30017, Language Basics",
//     color: "bg-green-200",
//   }
// ];

// export default function SchoolTimetable() {
// 	return (
// 		<div className="h-auto m-3 sm:m-4 lg:m-5">
//             {/* Welcome Bar */}
// 			<section className="flex h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
//                 <h1 className="text-lg font-bold content-center"> 
//                     Timetable
//                 </h1>
// 			</section>

//         <section className="flex-1 border border-gray-400 rounded-lg">
//             <div className="flex flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
//                <Timetable/>
//                 <section className="max-h-full flex-1">
//                     <div className="p-4">
//                         <h2 className="text-lg font-semibold mb-4 pt-2 pb-2">
//                             Key Dates
//                         </h2>

//                         {keyDates.map((item, index) => (
//                             <div 
//                                 key={index} 
//                                 className="flex border border-gray-400 rounded-lg p-3 mb-3"
//                             >
//                                 <div className={`w-10 h-10 mt-1 rounded-full mr-4 ${item.color}`}/>

//                                 <div className="flex-1">
//                                     <p className="font-semibold text-md">
//                                         {item.title}
//                                     </p>

//                                     <div className="text-sm text-gray-700">
//                                         <span className="font-semibold"> Due Date: </span> 
//                                         {item.dueDate}
//                                     </div>

//                                     <div className="text-sm text-gray-700 mb-1">
//                                         <span className="font-semibold"> Class: </span> 
//                                         {item.classInfo}
//                                     </div>

//                                     <p className="text-sm text-gray-700 leading-snug">
//                                         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus viverra ultrices mi nec ornare. Sed gravida ultricies elementum. Nam dapibus scelerisque arcu, quis commodo tellus ultrices ac.
//                                     </p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             </div>
//             </section>
//         </div>
//     )
// }

// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../interfaces/event"
import dayjs from 'dayjs';

>>>>>>> announcements-backend
const apiLink = "http://localhost:3000"

// This function fetches the events data from the ExpressJS API Route.
async function getEventData() {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/student/events`)
        const data = await response.json()
        const events: Event[] = []
        
        // On getting the data from the API route, the data is filtered into the Event interface.
<<<<<<< HEAD
        for (let i = 0; i < data.length; i++) {      
=======
        for (let i = 0; i < data.length; i++) {
>>>>>>> announcements-backend
            events.push({
                id: data[i].eventId,
                title: data[i].title,
                start: dayjs.unix(data[i].startDate).toISOString(),
<<<<<<< HEAD
                end: data[i].endDate == undefined ? undefined : dayjs.unix(data[i].endDate).toISOString(),
=======
                end: dayjs.unix(data[i].endDate).toISOString(),
>>>>>>> announcements-backend
                extendedProps: {
                    type: 'event',
                },
                description: data[i].description
            })
        }

        return events; 
    } 
    
    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}   

export default async function StudentTimetable() {
    const events: Event[] = await getEventData()

<<<<<<< HEAD
    // Fetches data from yesterday to the next 12 days
    const getUpcomingEvents = () => {
        const maxAmountOfItems = 5

        return events.filter((item, index) => {
            if (index < maxAmountOfItems) {
                const startDate = dayjs(item.start)
            
                if (startDate.isAfter(dayjs().subtract(1, 'day')) && startDate.isBefore(dayjs().add(12, 'day'))) {
                    return item
                }   
=======
    // Fetches data from yesterday to the next 6 days
    const getUpcomingEvents = () => {
        return events.filter((item) => {
            const startDate = dayjs(item.start)
            
            if (startDate.isAfter(dayjs().subtract(1, 'day')) && startDate.isBefore(dayjs().add(6, 'day'))) {
                return item
>>>>>>> announcements-backend
            }   
        })
    }

	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
            {/* Welcome Bar */}
			<section className="flex h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
                <h1 className="text-lg font-bold content-center"> 
                    Timetable
                </h1>
			</section>

            <section className="flex-1">
<<<<<<< HEAD
                <div className="flex flex-col lg:flex-row gap-3 sm:gap-x-4 lg:gap-x-5">
=======
                <div className="flex flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
>>>>>>> announcements-backend
                    <div className="flex-2 border border-gray-400 rounded-lg p-2">
                        <Timetable events={events}/>
                    </div>
                
                    <section className="max-h-full flex-1 border border-gray-400 rounded-lg">
                        <div className="p-4">
                            <h2 className="text-lg font-semibold mb-4">
                                Upcoming Dates
                            </h2>

<<<<<<< HEAD
                            {
                                getUpcomingEvents().length > 0
                                ?
                                getUpcomingEvents().map((item, index) => (
                                    <div 
                                        key={index} 
                                        className="flex flex-1 flex-col border border-gray-400 rounded-lg p-3 mb-3"
                                    >
=======
                            {getUpcomingEvents().map((item, index) => (
                                <div 
                                    key={index} 
                                    className="flex border border-gray-400 rounded-lg p-3 mb-3"
                                >
                                    <div className="flex-1">
>>>>>>> announcements-backend
                                        <h1 className="font-semibold text-md">
                                            {item.title}
                                        </h1>

                                        <div className="text-sm text-gray-700 mb-1">
                                            <p> {item.description} </p>
                                        </div>

<<<<<<< HEAD
                                        <div className="text-sm text-gray-500 flex flex-col mt-2">
=======
                                        <div className="text-sm text-gray-500 inline-block mt-2">
>>>>>>> announcements-backend
                                            <p className='inline-block'> 
                                                <span className="font-semibold"> Start of Event: </span>
                                                {dayjs(item.start).format('dddd, MMMM D, YYYY, hh:mmA')}
                                            </p> 

<<<<<<< HEAD
                                            {
                                                item.end == undefined
                                                ?
                                                undefined
                                                :
                                                <p className='inline-block'> 
                                                    <span className="font-semibold"> End of Event: </span>
                                                    {dayjs(item.end).format('dddd, MMMM D, YYYY, hh:mmA')}
                                                </p>
                                            } 
                                        </div>
                                    </div>
                                ))
                                :
                                <h1> There are no upcoming events </h1>
                            }
=======
                                            <p className='inline-block'> 
                                                <span className="font-semibold"> End of Event: </span>
                                                {dayjs(item.end).format('dddd, MMMM D, YYYY, hh:mmA')}
                                            </p> 
                                        </div>

                                    </div>
                                </div>
                            ))}
>>>>>>> announcements-backend
                        </div>
                    </section>
                </div>
            </section>
        </div>
    )
}