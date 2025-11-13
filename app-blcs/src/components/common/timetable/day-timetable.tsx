'use client'

import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { useState } from 'react'
import TimetableEvent from '@/interfaces/timetable'

// The page may take in a list of events to display on the page
interface TimetableProps {
  events?: TimetableEvent[]
}

export default function DayTimetable(props: TimetableProps) {
  // Sets the events to either the events given from the caller or an empty array, if none is given
  const [events] = useState<TimetableEvent[]>(props.events || [])

  return (  
    <div className="max-w-7xl mx-auto p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridDay"
        allDaySlot={false}
        headerToolbar={{
          left: 'prev,next',
          center: 'title',
          right: 'today',
        }}
        buttonText={{
          today: 'Today',
        }}  
        events={events}
        eventColor="#39684a"
        editable={false} 
        selectable={false} 
        height="auto"
        eventContent={(eventInfo) => (
          <div className="text-md p-2 leading-snug">
            <strong>{eventInfo.event.title}</strong>
          </div>
        )}
      />
    </div>
  )
}