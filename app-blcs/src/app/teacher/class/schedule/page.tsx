// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import Timetable from '@/components/common/timetable/timetable'
import Event from "../../../../interfaces/event"
import dayjs from 'dayjs';
import PageHeader from '@/components/teacher/page/header';
import { cookies } from 'next/headers';

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// This function fetches the class events from Moodle through the ExpressJS API Route.
async function getEventData(classId: string) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const response = await fetch(`${apiLink}/class/${classId}/schedule`)
    const data = await response.json()
    const events: Event[] = []
    
    // On getting the assignment events data from the API route, the data is filtered into the Event interface.
    for (let i = 0; i < data.length; i++) {      
      events.push({
        id: data[i].id,
        title: data[i].name,
        start: dayjs.unix(data[i].timestart).toISOString(),
        end: undefined,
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

export default async function TeacherClassSchedule() {
  // Gets the class id from the cookies
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''
  const events: Event[] = await getEventData(classId);

  console.log(events)

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
      {/* Welcome Bar */}
      <PageHeader title="Schedule"/>

      <section className="flex-1">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-x-4 lg:gap-x-5">
          <div className="flex-2 border border-gray-400 rounded-lg p-2">
            <Timetable events={events}/>
          </div>
        </div>
      </section>
    </div>
  )
}
