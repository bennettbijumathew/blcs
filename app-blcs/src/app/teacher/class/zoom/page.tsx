// // Frontend Code with Dummy Data
// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import {
//   PlusIcon,
//   PencilIcon,
//   TrashIcon,
//   CalendarIcon,
//   VideoCameraIcon,
// } from "@heroicons/react/24/outline"
// import PageHeader from "@/components/teacher/page/header"

// interface ZoomSession {
//   id: string
//   name: string
//   date: string
//   startTime: string
//   endTime: string
//   link: string
//   isRecurring: boolean
//   recurringPattern?: string
//   description?: string
// }

// interface ZoomRecording {
//   id: string
//   name: string
//   date: string
//   duration: string
//   link: string
//   description?: string
// }

// // Initial data
// const initialSessions: ZoomSession[] = [
//   {
//     id: "1",
//     name: "Week 4 - Part One",
//     date: "2025-04-28",
//     startTime: "12:00",
//     endTime: "13:00",
//     link: "https://zoom.us/j/123456789",
//     isRecurring: false,
//     description: "Introduction to Bengali grammar basics",
//   },
//   {
//     id: "2",
//     name: "Week 4 - Part Two",
//     date: "2025-04-29",
//     startTime: "14:00",
//     endTime: "16:00",
//     link: "https://zoom.us/j/987654321",
//     isRecurring: true,
//     recurringPattern: "weekly",
//     description: "Advanced conversation practice",
//   },
// ]

// const initialRecordings: ZoomRecording[] = [
//   {
//     id: "1",
//     name: "Week 1 - Part One",
//     date: "2025-04-07",
//     duration: "1 hour",
//     link: "https://zoom.us/rec/123",
//     description: "Course introduction and overview",
//   },
//   {
//     id: "2",
//     name: "Week 1 - Part Two",
//     date: "2025-04-08",
//     duration: "2 hours",
//     link: "https://zoom.us/rec/456",
//     description: "Basic vocabulary and pronunciation",
//   },
// ]

// function AddSessionModal({
//   isOpen,
//   onClose,
//   onSubmit,
//   editingSession,
// }: {
//   isOpen: boolean
//   onClose: () => void
//   onSubmit: (session: Omit<ZoomSession, "id">) => void
//   editingSession?: ZoomSession
// }) {
//   const [formData, setFormData] = useState<Omit<ZoomSession, "id">>({
//     name: "",
//     date: "",
//     startTime: "",
//     endTime: "",
//     link: "",
//     isRecurring: false,
//     recurringPattern: "weekly",
//     description: "",
//   })

//   // Populate formData when editingSession changes
//   useEffect(() => {
//     if (editingSession) {
//       setFormData({ ...editingSession })
//     } else {
//       setFormData({
//         name: "",
//         date: "",
//         startTime: "",
//         endTime: "",
//         link: "",
//         isRecurring: false,
//         recurringPattern: "weekly",
//         description: "",
//       })
//     }
//   }, [editingSession])

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (formData.name && formData.date && formData.startTime && formData.endTime) {
//       onSubmit(formData)
//       onClose()
//     }
//   }

//   const handleCancel = () => {
//     setFormData({
//       name: "",
//       date: "",
//       startTime: "",
//       endTime: "",
//       link: "",
//       isRecurring: false,
//       recurringPattern: "weekly",
//       description: "",
//     })
//     onClose()
//   }

//   if (!isOpen) return null

//   return (
//     <div
//       className={`fixed inset-0 z-50 ${isOpen ? "block" : "hidden"}`}
//       aria-labelledby="modal-title"
//       role="dialog"
//       aria-modal="true"
//     >
//       <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>

//       <div className="fixed inset-0 z-10 overflow-y-auto">
//         <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
//           <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-[600px]">
//             <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
//               <div className="sm:flex sm:items-start">
//                 <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
//                   <h3 className="text-base font-semibold leading-6 text-gray-900" id="modal-title">
//                     {editingSession ? "Edit" : "Add"} Zoom Session
//                   </h3>
//                 </div>
//               </div>
//             </div>
//             <form onSubmit={handleSubmit} className="space-y-4 px-4 pb-5 sm:px-6">
//               <div className="space-y-2">
//                 <label htmlFor="session-name" className="block text-sm font-medium text-gray-700">
//                   Meeting Title
//                 </label>
//                 <input
//                   type="text"
//                   id="session-name"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   placeholder="Enter meeting title"
//                   required
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <label htmlFor="session-date" className="block text-sm font-medium text-gray-700">
//                     Date
//                   </label>
//                   <input
//                     type="date"
//                     id="session-date"
//                     value={formData.date}
//                     onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                     required
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <label htmlFor="zoom-link" className="block text-sm font-medium text-gray-700">
//                     Zoom Link
//                   </label>
//                   <input
//                     type="text"
//                     id="zoom-link"
//                     value={formData.link}
//                     onChange={(e) => setFormData({ ...formData, link: e.target.value })}
//                     placeholder="https://zoom.us/j/..."
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <label htmlFor="start-time" className="block text-sm font-medium text-gray-700">
//                     Start Time
//                   </label>
//                   <input
//                     type="time"
//                     id="start-time"
//                     value={formData.startTime}
//                     onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
//                     required
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <label htmlFor="end-time" className="block text-sm font-medium text-gray-700">
//                     End Time
//                   </label>
//                   <input
//                     type="time"
//                     id="end-time"
//                     value={formData.endTime}
//                     onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
//                     required
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-center space-x-2">
//                 <button
//                   type="button"
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
//                     formData.isRecurring ? "bg-emerald-600" : "bg-gray-200"
//                   }`}
//                   onClick={() => setFormData({ ...formData, isRecurring: !formData.isRecurring })}
//                 >
//                   <span className="sr-only">Use setting</span>
//                   <span
//                     className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
//                       formData.isRecurring ? "translate-x-5" : "translate-x-0"
//                     }`}
//                   ></span>
//                 </button>
//                 <label htmlFor="recurring" className="text-sm font-medium text-gray-700">
//                   Recurring Meeting
//                 </label>
//               </div>

//               {formData.isRecurring && (
//                 <div className="space-y-2">
//                   <label htmlFor="recurring-pattern" className="block text-sm font-medium text-gray-700">
//                     Recurring Pattern
//                   </label>
//                   <select
//                     id="recurring-pattern"
//                     value={formData.recurringPattern}
//                     onChange={(e) => setFormData({ ...formData, recurringPattern: e.target.value })}
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   >
//                     <option value="daily">Daily</option>
//                     <option value="weekly">Weekly</option>
//                     <option value="biweekly">Bi-weekly</option>
//                     <option value="monthly">Monthly</option>
//                   </select>
//                 </div>
//               )}

//               <div className="space-y-2">
//                 <label htmlFor="description" className="block text-sm font-medium text-gray-700">
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   id="description"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   placeholder="Add meeting description..."
//                   rows={3}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>

//               <div className="flex justify-end gap-2">
//                 <button
//                   type="button"
//                   className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                   onClick={handleCancel}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="inline-flex justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
//                 >
//                   {editingSession ? "Update" : "Create"} Session
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// function AddRecordingModal({
//   isOpen,
//   onClose,
//   onSubmit,
//   editingRecording,
// }: {
//   isOpen: boolean
//   onClose: () => void
//   onSubmit: (recording: Omit<ZoomRecording, "id">) => void
//   editingRecording?: ZoomRecording
// }) {
//   const [formData, setFormData] = useState<Omit<ZoomRecording, "id">>({
//     name: "",
//     date: "",
//     duration: "",
//     link: "",
//     description: "",
//   })

//   // Populate formData when editingRecording changes
//   useEffect(() => {
//     if (editingRecording) {
//       setFormData({ ...editingRecording })
//     } else {
//       setFormData({
//         name: "",
//         date: "",
//         duration: "",
//         link: "",
//         description: "",
//       })
//     }
//   }, [editingRecording])

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (formData.name && formData.date && formData.duration && formData.link) {
//       onSubmit(formData)
//       onClose()
//     }
//   }

//   const handleCancel = () => {
//     setFormData({
//       name: "",
//       date: "",
//       duration: "",
//       link: "",
//       description: "",
//     })
//     onClose()
//   }

//   if (!isOpen) return null

//   return (
//     <div
//       className={`fixed inset-0 z-50 ${isOpen ? "block" : "hidden"}`}
//       aria-labelledby="modal-title"
//       role="dialog"
//       aria-modal="true"
//     >
//       <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>

//       <div className="fixed inset-0 z-10 overflow-y-auto">
//         <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
//           <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-[600px]">
//             <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
//               <div className="sm:flex sm:items-start">
//                 <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
//                   <h3 className="text-base font-semibold leading-6 text-gray-900" id="modal-title">
//                     {editingRecording ? "Edit" : "Add"} Recording
//                   </h3>
//                 </div>
//               </div>
//             </div>
//             <form onSubmit={handleSubmit} className="space-y-4 px-4 pb-5 sm:px-6">
//               <div className="space-y-2">
//                 <label htmlFor="recording-name" className="block text-sm font-medium text-gray-700">
//                   Recording Name
//                 </label>
//                 <input
//                   type="text"
//                   id="recording-name"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   placeholder="Enter recording name"
//                   required
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <label htmlFor="recording-date" className="block text-sm font-medium text-gray-700">
//                     Date
//                   </label>
//                   <input
//                     type="date"
//                     id="recording-date"
//                     value={formData.date}
//                     onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                     required
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
//                     Duration
//                   </label>
//                   <input
//                     type="text"
//                     id="duration"
//                     value={formData.duration}
//                     onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
//                     placeholder="e.g., 1 hour 30 minutes"
//                     required
//                     className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <label htmlFor="recording-link" className="block text-sm font-medium text-gray-700">
//                   Recording Link
//                 </label>
//                 <input
//                   type="text"
//                   id="recording-link"
//                   value={formData.link}
//                   onChange={(e) => setFormData({ ...formData, link: e.target.value })}
//                   placeholder="https://zoom.us/rec/..."
//                   required
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label htmlFor="recording-description" className="block text-sm font-medium text-gray-700">
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   id="recording-description"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   placeholder="Add recording description..."
//                   rows={3}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
//                 />
//               </div>

//               <div className="flex justify-end gap-2">
//                 <button
//                   type="button"
//                   className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                   onClick={handleCancel}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="inline-flex justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
//                 >
//                   {editingRecording ? "Update" : "Add"} Recording
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default function TeacherZoomPage() {
//   const [activeTab, setActiveTab] = useState("sessions")
//   const [sessions, setSessions] = useState<ZoomSession[]>(initialSessions)
//   const [recordings, setRecordings] = useState<ZoomRecording[]>(initialRecordings)
//   const [showSessionModal, setShowSessionModal] = useState(false)
//   const [showRecordingModal, setShowRecordingModal] = useState(false)
//   const [editingSession, setEditingSession] = useState<ZoomSession | undefined>()
//   const [editingRecording, setEditingRecording] = useState<ZoomRecording | undefined>()

//   const handleAddSession = (sessionData: Omit<ZoomSession, "id">) => {
//     const newSession: ZoomSession = {
//       ...sessionData,
//       id: Date.now().toString(),
//     }
//     setSessions([...sessions, newSession])
//   }

//   const handleEditSession = (session: ZoomSession) => {
//     setEditingSession(session)
//     setShowSessionModal(true)
//   }

//   const handleUpdateSession = (sessionData: Omit<ZoomSession, "id">) => {
//     if (editingSession) {
//       setSessions(sessions.map((s) => (s.id === editingSession.id ? { ...sessionData, id: editingSession.id } : s)))
//       setEditingSession(undefined)
//     }
//   }

//   const handleDeleteSession = (sessionId: string) => {
//     if (confirm("Are you sure you want to delete this session?")) {
//       setSessions(sessions.filter((s) => s.id !== sessionId))
//     }
//   }

//   const handleAddRecording = (recordingData: Omit<ZoomRecording, "id">) => {
//     const newRecording: ZoomRecording = {
//       ...recordingData,
//       id: Date.now().toString(),
//     }
//     setRecordings([...recordings, newRecording])
//   }

//   const handleEditRecording = (recording: ZoomRecording) => {
//     setEditingRecording(recording)
//     setShowRecordingModal(true)
//   }

//   const handleUpdateRecording = (recordingData: Omit<ZoomRecording, "id">) => {
//     if (editingRecording) {
//       setRecordings(
//         recordings.map((r) => (r.id === editingRecording.id ? { ...recordingData, id: editingRecording.id } : r)),
//       )
//       setEditingRecording(undefined)
//     }
//   }

//   const handleDeleteRecording = (recordingId: string) => {
//     if (confirm("Are you sure you want to delete this recording?")) {
//       setRecordings(recordings.filter((r) => r.id !== recordingId))
//     }
//   }

//   const formatTime = (time: string) => {
//     return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
//       hour: "numeric",
//       minute: "2-digit",
//       hour12: true,
//     })
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     })
//   }

//   return (
//     <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
//       <PageHeader title="Zoom">
//         <div className="flex gap-2">
//           <button
//             onClick={() => setActiveTab("sessions")}
//             className={`flex items-center px-4 py-2 rounded-md ${
//               activeTab === "sessions"
//                 ? "bg-emerald-700 hover:bg-emerald-800 text-white"
//                 : "border border-gray-300 text-gray-700 hover:bg-gray-50"
//             }`}
//           >
//             <VideoCameraIcon className="h-4 w-4 mr-2" />
//             Sessions
//           </button>
//           <button
//             onClick={() => setActiveTab("recordings")}
//             className={`flex items-center px-4 py-2 rounded-md ${
//               activeTab === "recordings"
//                 ? "bg-emerald-700 hover:bg-emerald-800 text-white"
//                 : "border border-gray-300 text-gray-700 hover:bg-gray-50"
//             }`}
//           >
//             <CalendarIcon className="h-4 w-4 mr-2" />
//             Recordings
//           </button>
//         </div>
//       </PageHeader>

//       <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-semibold">{activeTab === "sessions" ? "Zoom Sessions" : "Zoom Recordings"}</h2>
//           <button
//             onClick={() => {
//               if (activeTab === "sessions") {
//                 setEditingSession(undefined)
//                 setShowSessionModal(true)
//               } else {
//                 setEditingRecording(undefined)
//                 setShowRecordingModal(true)
//               }
//             }}
//             className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
//           >
//             <PlusIcon className="h-4 w-4 mr-2" />
//             Add {activeTab === "sessions" ? "Session" : "Recording"}
//           </button>
//         </div>

//         <div className="border border-gray-300 rounded-lg overflow-hidden">
//           {activeTab === "sessions" && (
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="text-left p-4 font-medium text-gray-700">Session Name</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Date &amp; Time</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Recurring</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Link</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {sessions.length > 0 ? (
//                   sessions.map((session) => (
//                     <tr key={session.id} className="border-b border-gray-100 hover:bg-gray-50">
//                       <td className="p-4">
//                         <div>
//                           <div className="font-medium">{session.name}</div>
//                           {session.description && <div className="text-sm text-gray-500">{session.description}</div>}
//                         </div>
//                       </td>
//                       <td className="p-4">
//                         <div>{formatDate(session.date)}</div>
//                         <div className="text-sm text-gray-500">
//                           {formatTime(session.startTime)} - {formatTime(session.endTime)}
//                         </div>
//                       </td>
//                       <td className="p-4">
//                         {session.isRecurring ? (
//                           <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                             {session.recurringPattern}
//                           </span>
//                         ) : (
//                           <span className="text-gray-500">One-time</span>
//                         )}
//                       </td>
//                       <td className="p-4">
//                         {session.link ? (
//                           <a
//                             href={session.link}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-blue-600 hover:text-blue-800 underline"
//                           >
//                             Join Meeting
//                           </a>
//                         ) : (
//                           <span className="text-gray-400">No link</span>
//                         )}
//                       </td>
//                       <td className="p-4">
//                         <div className="flex gap-2">
//                           <button
//                             onClick={() => handleEditSession(session)}
//                             className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                           >
//                             <PencilIcon className="h-4 w-4" />
//                           </button>
//                           <button
//                             onClick={() => handleDeleteSession(session.id)}
//                             className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-red-600 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                           >
//                             <TrashIcon className="h-4 w-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan={5} className="p-8 text-center text-gray-500">
//                       No sessions scheduled. Click &quot;Add Session&quot; to create your first meeting.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           )}

//           {activeTab === "recordings" && (
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="text-left p-4 font-medium text-gray-700">Recording Name</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Date</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Duration</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Link</th>
//                   <th className="text-left p-4 font-medium text-gray-700">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {recordings.length > 0 ? (
//                   recordings.map((recording) => (
//                     <tr key={recording.id} className="border-b border-gray-100 hover:bg-gray-50">
//                       <td className="p-4">
//                         <div>
//                           <div className="font-medium">{recording.name}</div>
//                           {recording.description && (
//                             <div className="text-sm text-gray-500">{recording.description}</div>
//                           )}
//                         </div>
//                       </td>
//                       <td className="p-4">{formatDate(recording.date)}</td>
//                       <td className="p-4">{recording.duration}</td>
//                       <td className="p-4">
//                         <a
//                           href={recording.link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-blue-600 hover:text-blue-800 underline"
//                         >
//                           Watch Recording
//                         </a>
//                       </td>
//                       <td className="p-4">
//                         <div className="flex gap-2">
//                           <button
//                             onClick={() => handleEditRecording(recording)}
//                             className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                           >
//                             <PencilIcon className="h-4 w-4" />
//                           </button>
//                           <button
//                             onClick={() => handleDeleteRecording(recording.id)}
//                             className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-red-600 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                           >
//                             <TrashIcon className="h-4 w-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan={5} className="p-8 text-center text-gray-500">
//                       No recordings available. Click &quot;Add Recording&quot; to upload your first recording.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>

//       <AddSessionModal
//         isOpen={showSessionModal}
//         onClose={() => {
//           setShowSessionModal(false)
//           setEditingSession(undefined)
//         }}
//         onSubmit={editingSession ? handleUpdateSession : handleAddSession}
//         editingSession={editingSession}
//       />

//       <AddRecordingModal
//         isOpen={showRecordingModal}
//         onClose={() => {
//           setShowRecordingModal(false)
//           setEditingRecording(undefined)
//         }}
//         onSubmit={editingRecording ? handleUpdateRecording : handleAddRecording}
//         editingRecording={editingRecording}
//       />
//     </div>
//   )
// }

// Frontend to Backend connection 
import dayjs from "dayjs"
import PageHeader from "@/components/teacher/page/header"
import { CalendarIcon, VideoCameraIcon } from "@heroicons/react/24/outline"
import { cookies } from "next/headers"

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

interface ZoomItem {
  ID: string
  METADATA: string
  title: string
  startDate: string
  endDate: string
  zoomLink?: string
  recordingLink?: string
  description?: string
  recurruring: string
}

async function getZoomData(classId: string) {
  try {
    const res = await fetch(`${apiLink}/teacher/classes/${classId}/zoom/`, {
      cache: "no-store",
    })

    if (!res.ok) {
      return []
    }

    const data: ZoomItem[] = await res.json()
    return data
  } catch (error) {
    console.error("Error fetching Zoom data:", error)
    return [] 
  }
  }

function formatTime(time: string) {
  return dayjs(`2000-01-01T${time}`).format("h:mm A")
}

function formatDate(dateString: string) {
  return dayjs(dateString).format("dddd, MMMM D, YYYY")
}

export default async function TeacherZoomPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  // Gets the class id from the cookies
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''
  const zoomData = await getZoomData(classId)
  const params = await searchParams
  const activeTab = params.tab || "sessions"

  // Separate sessions (with zoomLink) and recordings (with recordingLink)
  const sessions = zoomData
    .filter((item) => item.zoomLink)
    .map((item) => ({
      id: item.METADATA.split("::")[1],
      name: item.title || "Untitled Session",
      date: formatDate(item.startDate),
      startTime: formatTime(item.startDate),
      endTime: formatTime(item.endDate),
      link: item.zoomLink || "",
      isRecurring: item.recurruring !== "one-time",
      recurringPattern: item.recurruring || "weekly",
      description: item.description || "",
    }))

  const recordings = zoomData
    .filter((item) => item.recordingLink)
    .map((item) => {
      const start = dayjs(item.startDate)
      const end = dayjs(item.endDate)
      const durationMinutes = end.diff(start, "minute")
      const hours = Math.floor(durationMinutes / 60)
      const minutes = durationMinutes % 60
      const duration =
        hours > 0
          ? `${hours} hour${hours > 1 ? "s" : ""}${minutes > 0 ? ` ${minutes} minutes` : ""}`
          : `${minutes} minutes`

      return {
        id: item.METADATA.split("::")[1],
        name: item.title || "Untitled Recording",
        date: formatDate(item.startDate),
        duration,
        link: item.recordingLink || "",
        description: item.description || "",
      }
    })

  return (
    <div className="flex flex-col flex-1 gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Zoom">
        <div className="flex gap-2">
          <a
            href="?tab=sessions"
            className={`flex items-center px-4 py-2 rounded-md ${
              activeTab === "sessions"
                ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <VideoCameraIcon className="h-4 w-4 mr-2" />
            Sessions
          </a>
          <a
            href="?tab=recordings"
            className={`flex items-center px-4 py-2 rounded-md ${
              activeTab === "recordings"
                ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <CalendarIcon className="h-4 w-4 mr-2" />
            Recordings
          </a>
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">{activeTab === "sessions" ? "Zoom Sessions" : "Zoom Recordings"}</h2>
        </div>

        <div className="border border-gray-300 rounded-lg overflow-hidden">
          {activeTab === "sessions" && (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-700">Session Name</th>
                  <th className="text-left p-4 font-medium text-gray-700">Date & Time</th>
                  <th className="text-left p-4 font-medium text-gray-700">Recurring</th>
                  <th className="text-left p-4 font-medium text-gray-700">Link</th>
                </tr>
              </thead>
              <tbody>
                {sessions.length > 0 ? (
                  sessions.map((session) => (
                    <tr key={session.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{session.name}</div>
                          {session.description && <div className="text-sm text-gray-500">{session.description}</div>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div>{formatDate(session.date)}</div>
                        <div className="text-sm text-gray-500">
                          {formatTime(session.startTime)} - {formatTime(session.endTime)}
                        </div>
                      </td>
                      <td className="p-4">
                        {session.isRecurring ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {session.recurringPattern}
                          </span>
                        ) : (
                          <span className="text-gray-500">One-time</span>
                        )}
                      </td>
                      <td className="p-4">
                        {session.link ? (
                          <a
                            href={session.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 underline"
                          >
                            Join Meeting
                          </a>
                        ) : (
                          <span className="text-gray-400">No link</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      No sessions found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {activeTab === "recordings" && (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-700">Recording Name</th>
                  <th className="text-left p-4 font-medium text-gray-700">Date</th>
                  <th className="text-left p-4 font-medium text-gray-700">Duration</th>
                  <th className="text-left p-4 font-medium text-gray-700">Link</th>
                </tr>
              </thead>
              <tbody>
                {recordings.length > 0 ? (
                  recordings.map((recording) => (
                    <tr key={recording.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{recording.name}</div>
                          {recording.description && (
                            <div className="text-sm text-gray-500">{recording.description}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">{formatDate(recording.date)}</td>
                      <td className="p-4">{recording.duration}</td>
                      <td className="p-4">
                        <a
                          href={recording.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          Watch Recording
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      No recordings found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}