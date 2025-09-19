'use client'

import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { useState } from 'react'
import Event from "../../../interfaces/event"

// The page may take in a list of events to display on the page
interface TimetableProps {
  events?: Event[]
}

export default function Timetable(props: TimetableProps) {
  // Sets the events to either the events given from the caller or an empty array, if none is given
  const [events] = useState<Event[]>(props.events || [])

  return (
    <div className="max-w-7xl mx-auto p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        allDaySlot={false}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        buttonText={{
          today: 'Today',
          month: 'Month',
          week: 'Week',
          day: 'Day'
        }}  
        events={events}
        eventColor="#0d449cff"
        editable={false} 
        selectable={false} 
        height="auto"
        eventContent={(eventInfo) => (
          <div className="text-xs leading-snug">
            <strong>{eventInfo.event.title}</strong>
            
            <div className="text-gray-600">
              {eventInfo.event.extendedProps.classInfo}
            </div>
          </div>
        )}
      />
    </div>
  )
}