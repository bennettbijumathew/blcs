'use client'

import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

// The page may take in a list of events to display on the page
interface Event {
  title: string,
  calendarDate: string
}

interface TimetableProps {
    events?: Event[]
}

export default function Timetable(props: TimetableProps) {
    const calendarEvents = (props.events || []).map(evt => ({
        title: evt.title,
        start: evt.calendarDate,
        allDay: true, 
    }))

  return (
    <div className="max-w-7xl mx-auto p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        allDaySlot={false}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth',
        }}
        buttonText={{
          today: 'Today',
          month: 'Month',
        }}  
        events={calendarEvents}
        eventColor="#39684a"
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
