// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../interfaces/event"
import dayjs from 'dayjs';
import PageHeader from '@/components/student/page/header';

const apiLink = "http://localhost:3000"

// This function fetches the events data from the ExpressJS API Route.
async function getEventData(): Promise<Event[]> {
    try {
        const response = await fetch(`${apiLink}/student/events`, { cache: 'no-store' })
        const data = await response.json()
        const events: Event[] = []
        
        // On getting the data from the API route, the data is filtered into the Event interface.
        for (let i = 0; i < data.length; i++) {
            events.push({
                id: data[i].eventId,
                title: data[i].title,
                start: data[i].startDate,
                end: data[i].endDate == undefined ? undefined : data[i].endDate,
                extendedProps: {
                    type: 'event',
                },
            })
        }
        
        return events
    } 
    
    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}   

export default async function StudentTimetable() {
    const events: Event[] = await getEventData()
    
    return (
        <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5 gap-y-3 sm:gap-y-4 lg:gap-y-5">
            <PageHeader title="Events Timetable"/>

            <div className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-4">
                <Timetable events={events} />
             </div>
        </div>
    )
}