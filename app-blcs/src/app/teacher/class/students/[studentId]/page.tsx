// 265       router.push(`/teacher/class/results?student=${student.id}&name=${encodeURIComponent(student.name)}`)
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronLeftIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon,
  UserIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  CalendarIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline"
import {
  getStudent,
  getStudentIncidents,
  createBehaviorIncident,
  updateIncidentStatus,
  deleteIncident,
  type Student,
  type BehaviorIncident,
} from "../student-behavior-data"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import PageHeader from "@/components/teacher/page/header"

interface StudentPageParams {
  studentId: string
}

interface StudentPageProps {
  params: Promise<StudentPageParams>
}

// Edit Incident Modal
function EditIncidentModal({
  incident,
  onClose,
  onSave,
}: {
  incident: BehaviorIncident
  onClose: () => void
  onSave: (incidentId: string, status: "Active" | "Resolved" | "Under Review") => void
}) {
  const [status, setStatus] = useState<"Active" | "Resolved" | "Under Review">(incident.status)

  const handleSave = () => {
    onSave(incident.id, status)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Edit Incident</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type:</label>
              <div className="p-2 bg-gray-100 rounded text-sm">{incident.type}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reason:</label>
              <div className="p-2 bg-gray-100 rounded text-sm max-h-20 overflow-y-auto">{incident.reason}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status:</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "Active" | "Resolved" | "Under Review")}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Under Review">Under Review</option>
                <option value="Active">Active</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                <CheckIcon className="w-4 h-4" />
                Save
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Add Incident Modal
function AddIncidentModal({
  student,
  onClose,
  onSubmit,
}: {
  student: Student
  onClose: () => void
  onSubmit: (type: "Detention" | "Incident" | "Suspension", reason: string) => void
}) {
  const [type, setType] = useState<"Detention" | "Incident" | "Suspension">("Incident")
  const [reason, setReason] = useState("")

  const handleSubmit = () => {
    if (reason.trim()) {
      onSubmit(type, reason.trim())
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Add New Incident</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Student:</label>
              <div className="p-2 bg-gray-100 rounded text-sm font-medium">{student.name}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type:</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as "Detention" | "Incident" | "Suspension")}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Incident">Incident</option>
                <option value="Detention">Detention</option>
                <option value="Suspension">Suspension</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reason:</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe the incident in detail..."
                className="w-full h-24 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSubmit}
                disabled={!reason.trim()}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition-colors"
              >
                <CheckIcon className="w-4 h-4" />
                Submit
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function StudentDetailPage({ params }: StudentPageProps) {
  const router = useRouter()
  const [studentId, setStudentId] = useState<number | null>(null)
  const [student, setStudent] = useState<Student | null>(null)
  const [incidents, setIncidents] = useState<BehaviorIncident[]>([])
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [activeTab, setActiveTab] = useState<"overview" | "incidents" | "timeline">("overview")
  const [editingIncident, setEditingIncident] = useState<BehaviorIncident | null>(null)
  const [showAddIncident, setShowAddIncident] = useState(false)

  useEffect(() => {
    const loadParams = async () => {
      const resolvedParams = await params
      const id = Number.parseInt(resolvedParams.studentId, 10)
      setStudentId(id)

      const studentData = getStudent(id)
      if (studentData) {
        setStudent(studentData)
        const studentIncidents = getStudentIncidents(id)
        setIncidents(studentIncidents)
      } else {
        router.replace("/teacher/class/students")
      }
    }

    loadParams()
  }, [params, router, refreshTrigger])

  const handleBackToStudents = () => {
    router.push("/teacher/class/students")
  }

  const handleAddIncident = (type: "Detention" | "Incident" | "Suspension", reason: string) => {
    if (studentId) {
      createBehaviorIncident(studentId, type, reason, "Current Teacher")
      setRefreshTrigger((prev) => prev + 1)
    }
  }

  const handleEditIncident = (incidentId: string, status: "Active" | "Resolved" | "Under Review") => {
    updateIncidentStatus(incidentId, status)
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleDeleteIncident = (incidentId: string) => {
    if (
      confirm("Are you sure you want to delete this incident? This will also decrease the student's behavior count.")
    ) {
      deleteIncident(incidentId)
      setRefreshTrigger((prev) => prev + 1)
    }
  }

  const handleViewGrades = () => {
    if (student) {
      router.push(`/teacher/class/results?student=${student.id}&name=${encodeURIComponent(student.name)}`)
    }
  }

  if (!student) {
    return (
      <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
        <PageHeader title="Loading..." />
        <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
          <div className="text-center py-12">
            <div className="text-gray-500">Loading student information...</div>
          </div>
        </div>
      </div>
    )
  }

  const behaviorData = [
    { name: "Detentions", value: student.behavior.detentions, color: "#f59e0b" },
    { name: "Incidents", value: student.behavior.incidents, color: "#ef4444" },
    { name: "Suspensions", value: student.behavior.suspensions, color: "#dc2626" },
  ]

  const totalBehaviorIssues = student.behavior.detentions + student.behavior.incidents + student.behavior.suspensions

  // Create timeline data for the chart
  const timelineData = incidents
    .slice(0, 10) // Last 10 incidents
    .reverse()
    .map((incident, index) => ({
      name: `${index + 1}`,
      date: incident.date,
      type: incident.type,
      value: incident.type === "Suspension" ? 3 : incident.type === "Incident" ? 2 : 1,
    }))

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-red-100 text-red-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      case "Under Review":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Suspension":
        return "bg-red-200 text-red-900"
      case "Incident":
        return "bg-red-100 text-red-800"
      case "Detention":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title={`${student.name} - Student Profile`}>
        <div className="flex gap-2">
          <button
            onClick={handleBackToStudents}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            Back to Students
          </button>
          <button
            onClick={() => setShowAddIncident(true)}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Report Incident
          </button>
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg bg-white">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 pt-4">
            {[
              { id: "overview", name: "Overview", icon: UserIcon },
              { id: "incidents", name: "Incidents", icon: ExclamationTriangleIcon },
              { id: "timeline", name: "Timeline", icon: CalendarIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "overview" | "incidents" | "timeline")}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-emerald-500 text-emerald-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Student Basic Info */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {/* Basic Info Card */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                        <UserIcon className="w-8 h-8 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900">{student.name}</h2>
                        <p className="text-gray-600">Student ID: {student.id}</p>
                        <p className="text-gray-600">{student.email}</p>
                      </div>
                      <button
                        onClick={handleViewGrades}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
                      >
                        View Grades
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Year Level:</span> {student.yearLevel}
                      </div>
                      <div>
                        <span className="font-medium">Gender:</span> {student.gender}
                      </div>
                      <div>
                        <span className="font-medium">Age:</span> {student.age}
                      </div>
                      <div>
                        <span className="font-medium">Date of Birth:</span> {student.dateOfBirth}
                      </div>
                      <div>
                        <span className="font-medium">Attendance:</span>{" "}
                        <span
                          className={`font-medium ${
                            student.attendance >= 95
                              ? "text-green-600"
                              : student.attendance >= 90
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {student.attendance}%
                        </span>
                      </div>
                      <div>
                        <span className="font-medium">Overall Grade:</span>{" "}
                        <span className="font-medium text-blue-600">{student.overallGrade}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Medical Info */}
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h4 className="font-semibold mb-3 text-red-800">Medical Information</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Allergens:</span>{" "}
                        {student.allergens.length > 0 ? student.allergens.join(", ") : "None"}
                      </div>
                      <div>
                        <span className="font-medium">Conditions:</span>{" "}
                        {student.conditions.length > 0 ? student.conditions.join(", ") : "None"}
                      </div>
                    </div>
                  </div>

                  {/* Emergency Contacts */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-3 text-blue-800">Emergency Contacts</h4>
                    <div className="space-y-3">
                      {student.emergencyContacts.map((contact, index) => (
                        <div key={index} className="flex items-center space-x-3 text-sm">
                          <PhoneIcon className="w-4 h-4 text-blue-600" />
                          <div>
                            <span className="font-medium">{contact.name}</span> ({contact.relationship})
                            <br />
                            <span className="text-gray-600">{contact.phone}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Behavior Summary */}
                <div className="space-y-6">
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold mb-4 text-yellow-800">Behavior Summary</h4>

                    <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                      <div className="bg-orange-100 p-3 rounded">
                        <div className="text-xl font-bold text-orange-800">{student.behavior.detentions}</div>
                        <div className="text-xs text-orange-600">Detentions</div>
                      </div>
                      <div className="bg-red-100 p-3 rounded">
                        <div className="text-xl font-bold text-red-800">{student.behavior.incidents}</div>
                        <div className="text-xs text-red-600">Incidents</div>
                      </div>
                      <div className="bg-red-200 p-3 rounded">
                        <div className="text-xl font-bold text-red-900">{student.behavior.suspensions}</div>
                        <div className="text-xs text-red-700">Suspensions</div>
                      </div>
                    </div>

                    {totalBehaviorIssues > 0 && (
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={behaviorData.filter((item) => item.value > 0)}
                              cx="50%"
                              cy="50%"
                              innerRadius={30}
                              outerRadius={60}
                              dataKey="value"
                            >
                              {behaviorData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {totalBehaviorIssues === 0 && (
                      <div className="text-center py-4">
                        <CheckIcon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                        <p className="text-sm text-green-600 font-medium">No Behavior Issues</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-gray-800">Quick Stats</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total Incidents:</span>
                        <span className="font-medium">{incidents.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active Issues:</span>
                        <span className="font-medium text-red-600">
                          {incidents.filter((i) => i.status === "Active").length}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Resolved Issues:</span>
                        <span className="font-medium text-green-600">
                          {incidents.filter((i) => i.status === "Resolved").length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "incidents" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Behavior Incidents</h3>
                <span className="text-sm text-gray-500">{incidents.length} total incidents</span>
              </div>

              {incidents.length > 0 ? (
                <div className="space-y-4">
                  {incidents.map((incident) => (
                    <div key={incident.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(incident.type)}`}
                          >
                            {incident.type}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}
                          >
                            {incident.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingIncident(incident)}
                            className="text-blue-600 hover:text-blue-800 p-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteIncident(incident.id)}
                            className="text-red-600 hover:text-red-800 p-1"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-gray-800">{incident.reason}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4" />
                            {incident.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <UserIcon className="w-4 h-4" />
                            Reported by {incident.reportedBy}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">No Incidents Reported</h3>
                  <p className="text-gray-500 mb-4">This student has a clean behavior record.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "timeline" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Behavior Timeline</h3>
                <span className="text-sm text-gray-500">Last 10 incidents</span>
              </div>

              {timelineData.length > 0 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={timelineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis
                        domain={[0, 3]}
                        tickFormatter={(value) => {
                          if (value === 3) return "Suspension"
                          if (value === 2) return "Incident"
                          if (value === 1) return "Detention"
                          return ""
                        }}
                      />
                      <Tooltip
                        labelFormatter={(label) => `Incident ${label}`}
                        formatter={(value: any, name: any, props: any) => [props.payload.type, "Type"]}
                      />
                      <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">No Timeline Data</h3>
                  <p className="text-gray-500">No incidents to display in timeline.</p>
                </div>
              )}

              {/* Recent Incidents List */}
              {incidents.length > 0 && (
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Recent Activity</h4>
                  <div className="space-y-3">
                    {incidents.slice(0, 5).map((incident) => (
                      <div key={incident.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            incident.type === "Suspension"
                              ? "bg-red-600"
                              : incident.type === "Incident"
                                ? "bg-red-400"
                                : "bg-orange-400"
                          }`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{incident.type}</span>
                            <span className="text-xs text-gray-500">{incident.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{incident.reason}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(incident.status)}`}>
                          {incident.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {editingIncident && (
        <EditIncidentModal
          incident={editingIncident}
          onClose={() => setEditingIncident(null)}
          onSave={handleEditIncident}
        />
      )}

      {showAddIncident && (
        <AddIncidentModal student={student} onClose={() => setShowAddIncident(false)} onSubmit={handleAddIncident} />
      )}
    </div>
  )
}
