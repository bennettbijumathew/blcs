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
  {
    id: 'C1',
    title: 'Math 101',
    start: '2025-08-13T08:00:00',
    end: '2025-08-13T09:30:00',
    color: '#00a732ff',
    extendedProps: {
      classInfo: 'Room 101',
      type: 'class',
    },
  },
  {
    id: 'C2',
    title: 'English Literature',
    start: '2025-08-21T10:00:00',
    end: '2025-08-21T11:30:00',
    color: '#f97316',
    extendedProps: {
      classInfo: 'Room 102',
      type: 'class',
    },
  },
  {
    id: 'C3',
    title: 'History Test',
    start: '2025-08-1T09:00:00',
    end: '2025-08-1T10:00:00',
    color: '#2800d8ff',
    extendedProps: {
      classInfo: 'Room 201',
      type: 'test',
    },
  },
  {
    id: 'C4',
    title: 'Physics Lab',
    start: '2025-08-22T11:00:00',
    end: '2025-08-22T12:30:00',
    color: '#f215faff',
    extendedProps: {
      classInfo: 'Lab 1',
      type: 'class',
    },
  },
  {
    id: 'C5',
    title: 'Assignment: Chemistry',
    start: '2025-08-19T13:00:00',
    end: '2025-08-19T14:00:00',
    color: '#00ffbfff',
    extendedProps: {
      classInfo: 'Due in class',
      type: 'assignment',
    },
  },
  {
    id: 'C6',
    title: 'Art Class',
    start: '2025-08-23T14:30:00',
    end: '2025-08-23T16:00:00',
    color: '#facc15',
    extendedProps: {
      classInfo: 'Room 105',
      type: 'class',
    },
  },
];

export default function Timetable() {
  const [events] = useState<Event[]>(Classes)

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
