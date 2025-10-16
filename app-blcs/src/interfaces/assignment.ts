export default interface Assignment {
    id: string 
    title: string
    type?: string | null
    submitDate?: number | null
    dueDate?: number
    closeDate?: number | null
    gradedDate?: number | null
    link?: string | null
    mark?: string | null
}
