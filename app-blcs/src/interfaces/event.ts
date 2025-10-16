export default interface Event {
  id: string
  title: string
  start: string
<<<<<<< HEAD
  end?: string | undefined
=======
  end?: string
>>>>>>> announcements-backend
  color?: string
  extendedProps?: {
    classInfo?: string
    type?: 'class' | 'test' | 'assignment' | 'event'
  }
  description?: string
}