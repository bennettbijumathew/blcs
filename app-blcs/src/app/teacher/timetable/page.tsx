// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import TimetableEvent from "../../../interfaces/timetable"
import dayjs from 'dayjs';
import PageHeader from '@/components/teacher/page/header';

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? "";

// This function fetches the timetable data from the ExpressJS API Route.
async function getTimetableData() {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/teacher/timetable`)
        const data = await response.json()
        const timetable: TimetableEvent[] = []
        
        // On getting the data from the API route, the data is filtered into the Timetable interface.
        for (let i = 0; i < data.length; i++) {      
            timetable.push({
                id: data[i].eventId,
                title: data[i].className,
                start: `${data[i].date}T${data[i].startTime}:00.000Z`,
                end: `${data[i].date}T${data[i].endTime}:00.000Z`,
            })
        }

        return timetable; 
    } 
    
    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}   

export default async function TeacherTimetable() {
    // Fetches timetable data from the DynamoDB through the ExpressJS API
    const timetable: TimetableEvent[] = await getTimetableData()

    // Fetches data from yesterday to the next 12 days
    const getUpcomingEvents = () => {
        const maxAmountOfItems = 5

        return timetable.filter((item, index) => {
            if (index < maxAmountOfItems) {
                const startDate = dayjs(item.start)
            
                if (startDate.isAfter(dayjs().subtract(1, 'day')) && startDate.isBefore(dayjs().add(12, 'day'))) {
                    return item
                }   
            }   
        })
    }

	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5 ">
            {/* Welcome Bar */}
            <PageHeader title="Timetable"/>

            <section className="flex-1 mt-3 sm:mt-4 lg:mt-5">
                <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 lg:gap-5">
                    <div className="flex-2 border border-gray-400 rounded-lg p-4">
                        <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                            <h1 className="font-bold text-lg"> 
                                Calendar
                            </h1>
                        </div>

                        <Timetable events={timetable}/>
                    </div>
                
                    <section className="max-h-full flex-1 border border-gray-400 rounded-lg p-4">
                        <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                            <h1 className="font-bold text-lg"> 
                                Upcoming Timetable Events
                            </h1>
                        </div>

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

                                    <div className="text-sm text-gray-500 flex flex-col">
                                        <p className='inline-block'> 
                                            {dayjs(item.start).format('dddd, MMMM D, YYYY')}
                                        </p> 

                                        {
                                            item.end == undefined
                                            ?
                                            undefined
                                            :
                                            <p className='inline-block'> 
                                                {`${dayjs(item.start).format('hh:mmA')} - ${dayjs(item.end).format('hh:mmA')}`}
                                            </p>
                                        } 
                                    </div>
                                </div>
                            ))
                            :
                            <h1> There are no upcoming events </h1>
                        }
                    </section>
                </div>
            </section>
        </div>
    )
}
