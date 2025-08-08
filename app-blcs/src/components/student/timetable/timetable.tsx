'use client'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { useState } from 'react'

interface Event {
  id: string
  title: string
  start: string
  end?: string
  color?: string
  extendedProps?: {
    classInfo?: string
    type?: 'class' | 'test' | 'assignment'
  }
}

const Classes: Event[] = [
  
]

export default function Timetable() {
  const [events, setEvents] = useState<Event[]>(Classes)

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">School Timetable</h1>
     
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
            eventColor="#3b82f6"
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
