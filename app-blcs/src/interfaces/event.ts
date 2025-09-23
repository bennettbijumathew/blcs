export default interface Event {
  id: string
  title: string
  start: string
  end?: string | null
  color?: string
  extendedProps?: {
    classInfo?: string
    type?: 'class' | 'test' | 'assignment' | 'event'
  }
  description?: string
}