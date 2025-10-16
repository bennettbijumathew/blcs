// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../interfaces/event"
import dayjs from 'dayjs';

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
                start: dayjs.unix(data[i].startDate).toISOString(),
                end: data[i].endDate == undefined ? undefined : dayjs.unix(data[i].endDate).toISOString(),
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
        <div>
            <Timetable events={events} />
        </div>
    )
}