// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../interfaces/event"
import dayjs from 'dayjs';

const apiLink = "http://localhost:3000"

// This function fetches the events data from the ExpressJS API Route.
async function getEventData() {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/student/events`)
        const data = await response.json()
        const events: Event[] = []
        
        // On getting the data from the API route, the data is filtered into the Event interface.
        for (let i = 0; i < data.length; i++) {      
            console.log(data[i].endDate == undefined)      

            events.push({
                id: data[i].eventId,
                title: data[i].title,
                start: dayjs.unix(data[i].startDate).toISOString(),
                end: data[i].endDate == undefined ? undefined : dayjs.unix(data[i].endDate).toISOString(),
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

    // Fetches data from yesterday to the next 12 days
    const getUpcomingEvents = () => {
        const maxAmountOfItems = 5

        return events.filter((item, index) => {
            if (index < maxAmountOfItems) {
                const startDate = dayjs(item.start)
            
                if (startDate.isAfter(dayjs().subtract(1, 'day')) && startDate.isBefore(dayjs().add(12, 'day'))) {
                    return item
                }   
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
                <div className="flex flex-col lg:flex-row gap-3 sm:gap-x-4 lg:gap-x-5">
                    <div className="flex-2 border border-gray-400 rounded-lg p-2">
                        <Timetable events={events}/>
                    </div>
                
                    <section className="max-h-full flex-1 border border-gray-400 rounded-lg">
                        <div className="p-4">
                            <h2 className="text-lg font-semibold mb-4">
                                Upcoming Dates
                            </h2>

                            {
                                getUpcomingEvents().length > 0
                                ?
                                getUpcomingEvents().map((item, index) => (
                                    <div 
                                        key={index} 
                                        className="flex flex-1 flex-col border border-gray-400 rounded-lg p-3 mb-3"
                                    >
                                        <h1 className="font-semibold text-md">
                                            {item.title}
                                        </h1>

                                        <div className="text-sm text-gray-700 mb-1">
                                            <p> {item.description} </p>
                                        </div>

                                        <div className="text-sm text-gray-500 flex flex-col mt-2">
                                            <p className='inline-block'> 
                                                <span className="font-semibold"> Start of Event: </span>
                                                {dayjs(item.start).format('dddd, MMMM D, YYYY, hh:mmA')}
                                            </p> 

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
                        </div>
                    </section>
                </div>
            </section>
        </div>
    )
}
