// Need to install recharts "npm install recharts"
// Reset button needs to be uncommented when wanting to demonstrate 
// Line 520                             onClick={() => router.push(`/teacher/class/students/${student.id}`)}

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  MagnifyingGlassIcon,
  PlusIcon,
  ChartPieIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  XMarkIcon,
  CheckIcon,
  UserIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline"
import {
  getAllStudents,
  createBehaviorIncident,
  getBehaviorStatistics,
  resetStudentDataToDefault,
  type Student,
  type BehaviorIncident,
} from "./student-behavior-data"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import PageHeader from "@/components/teacher/page/page-header"

// Components
function StudentProfile({ student, onClose }: { student: Student; onClose: () => void }) {
  const behaviorData = [
    { name: "Detentions", value: student.behavior.detentions, color: "#f59e0b" },
    { name: "Incidents", value: student.behavior.incidents, color: "#ef4444" },
    { name: "Suspensions", value: student.behavior.suspensions, color: "#dc2626" },
  ]

  const totalBehaviorIssues = student.behavior.detentions + student.behavior.incidents + student.behavior.suspensions

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Student Profile</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Student Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                    <UserIcon className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{student.name}</h3>
                    <p className="text-gray-600">Year Level: {student.yearLevel}</p>
                    <p className="text-gray-600">{student.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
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
                    <span className="font-medium">Attendance:</span> {student.attendance}%
                  </div>
                </div>
              </div>

              {/* Medical Info */}
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-red-800">Medical Information</h4>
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
              <div className="bg-blue-50 p-4 rounded-lg">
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

            {/* Behavior Stats */}
            <div className="space-y-6">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-4 text-yellow-800">Behavior Summary</h4>

                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div className="bg-orange-100 p-2 rounded">
                    <div className="text-lg font-bold text-orange-800">{student.behavior.detentions}</div>
                    <div className="text-xs text-orange-600">Detentions</div>
                  </div>
                  <div className="bg-red-100 p-2 rounded">
                    <div className="text-lg font-bold text-red-800">{student.behavior.incidents}</div>
                    <div className="text-xs text-red-600">Incidents</div>
                  </div>
                  <div className="bg-red-200 p-2 rounded">
                    <div className="text-lg font-bold text-red-900">{student.behavior.suspensions}</div>
                    <div className="text-xs text-red-700">Suspensions</div>
                  </div>
                </div>

                {totalBehaviorIssues > 0 && (
                  <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={behaviorData.filter((item) => item.value > 0)}
                          cx="50%"
                          cy="50%"
                          innerRadius={20}
                          outerRadius={50}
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
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-green-800">Academic Performance</h4>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-700">{student.overallGrade}%</div>
                  <div className="text-sm text-green-600 mb-3">Overall Grade</div>
                  <button
                    onClick={() => {
                      onClose()
                      window.location.href = `/teacher/class/results?student=${student.id}&name=${encodeURIComponent(student.name)}`
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
                  >
                    View Full Grades
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BehaviorIncidentForm({
  student,
  onClose,
  onSubmit,
}: {
  student: Student
  onClose: () => void
  onSubmit: (incident: Omit<BehaviorIncident, "id" | "timestamp">) => void
}) {
  const [type, setType] = useState<"Detention" | "Incident" | "Suspension">("Incident")
  const [reason, setReason] = useState("")

  const handleSubmit = () => {
    if (reason.trim()) {
      onSubmit({
        studentId: student.id,
        type,
        reason: reason.trim(),
        date: new Date().toISOString().split("T")[0],
        reportedBy: "Current User",
        status: "Under Review",
      })
      onClose()
    }
  }

  const behaviorData = [
    { name: "Detentions", value: student.behavior.detentions, color: "#f59e0b" },
    { name: "Incidents", value: student.behavior.incidents, color: "#ef4444" },
    { name: "Suspensions", value: student.behavior.suspensions, color: "#dc2626" },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Report Behavior Incident</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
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
                  className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={!reason.trim()}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors"
                >
                  <CheckIcon className="w-4 h-4" />
                  Submit
                </button>
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-md transition-colors"
                >
                  <XMarkIcon className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-4">{student.name}</h3>

              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-orange-100 p-2 rounded">
                  <div className="text-lg font-bold text-orange-800">{student.behavior.detentions}</div>
                  <div className="text-xs text-orange-600">Detentions</div>
                </div>
                <div className="bg-red-100 p-2 rounded">
                  <div className="text-lg font-bold text-red-800">{student.behavior.incidents}</div>
                  <div className="text-xs text-red-600">Incidents</div>
                </div>
                <div className="bg-red-200 p-2 rounded">
                  <div className="text-lg font-bold text-red-900">{student.behavior.suspensions}</div>
                  <div className="text-xs text-red-700">Suspensions</div>
                </div>
              </div>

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
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BehaviorDashboard({ students }: { students: Student[] }) {
  const stats = getBehaviorStatistics()

  const chartData = students
    .map((student) => ({
      name: student.name.split(" ")[0],
      detentions: student.behavior.detentions,
      incidents: student.behavior.incidents,
      suspensions: student.behavior.suspensions,
      total: student.behavior.detentions + student.behavior.incidents + student.behavior.suspensions,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="flex items-center">
            <ClockIcon className="w-8 h-8 text-orange-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-orange-800">{stats.totalDetentions}</div>
              <div className="text-sm text-orange-600">Total Detentions</div>
            </div>
          </div>
        </div>

        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-8 h-8 text-red-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-red-800">{stats.totalIncidents}</div>
              <div className="text-sm text-red-600">Total Incidents</div>
            </div>
          </div>
        </div>

        <div className="bg-red-100 p-4 rounded-lg border border-red-300">
          <div className="flex items-center">
            <XMarkIcon className="w-8 h-8 text-red-700 mr-3" />
            <div>
              <div className="text-2xl font-bold text-red-900">{stats.totalSuspensions}</div>
              <div className="text-sm text-red-700">Total Suspensions</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Behavior Issues by Student</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="detentions" fill="#f59e0b" name="Detentions" />
              <Bar dataKey="incidents" fill="#ef4444" name="Incidents" />
              <Bar dataKey="suspensions" fill="#dc2626" name="Suspensions" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default function StudentsPage() {
  const router = useRouter()
  const [students, setStudents] = useState<Student[]>([])
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  // Load students from data
  const loadStudents = () => {
    const allStudents = getAllStudents()
    setStudents(allStudents)
  }

  useEffect(() => {
    loadStudents()
  }, [refreshTrigger])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [showIncidentForm, setShowIncidentForm] = useState<Student | null>(null)
  const [activeView, setActiveView] = useState<"list" | "dashboard">("list")

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleIncidentSubmit = (incident: Omit<BehaviorIncident, "id" | "timestamp">) => {
    const incidentId = createBehaviorIncident(incident.studentId, incident.type, incident.reason, incident.reportedBy)

    if (incidentId) {
      // Trigger a refresh to update the UI with new behavior counts
      setRefreshTrigger((prev) => prev + 1)
      alert(`Behavior incident reported successfully! Incident ID: ${incidentId}`)
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Students">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveView("list")}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeView === "list"
                ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            Student List
          </button>
          <button
            onClick={() => setActiveView("dashboard")}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeView === "dashboard"
                ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <ChartPieIcon className="w-4 h-4 inline mr-2" />
            Dashboard
          </button>
          {/* <button
            onClick={() => {
              if (confirm("Are you sure you want to reset all student data to default? This will delete all custom incidents and restore original data.")) {
                resetStudentDataToDefault()
                setRefreshTrigger(prev => prev + 1)
              }
            }}
            className="border border-red-300 text-red-600 hover:bg-red-50 bg-transparent px-4 py-2 rounded-md transition-colors"
          >
            Reset Data
          </button> */}
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        {activeView === "dashboard" ? (
          <BehaviorDashboard students={students} />
        ) : (
          <>
            {/* Search */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Students Table */}
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student Full Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Year Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Behavior Issues
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Attendance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStudents.map((student) => {
                    const totalIssues =
                      student.behavior.detentions + student.behavior.incidents + student.behavior.suspensions
                    return (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => router.push(`/teacher/class/students/${student.id}`)}
                            className="text-emerald-600 hover:text-emerald-800 font-medium"
                          >
                            {student.name}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.yearLevel}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex space-x-2">
                            {student.behavior.detentions > 0 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                {student.behavior.detentions} D
                              </span>
                            )}
                            {student.behavior.incidents > 0 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                {student.behavior.incidents} I
                              </span>
                            )}
                            {student.behavior.suspensions > 0 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-200 text-red-900">
                                {student.behavior.suspensions} S
                              </span>
                            )}
                            {totalIssues === 0 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                No Issues
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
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
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => setShowIncidentForm(student)}
                            className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          >
                            <PlusIcon className="w-4 h-4 mr-1" />
                            Report
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      {selectedStudent && <StudentProfile student={selectedStudent} onClose={() => setSelectedStudent(null)} />}

      {showIncidentForm && (
        <BehaviorIncidentForm
          student={showIncidentForm}
          onClose={() => setShowIncidentForm(null)}
          onSubmit={handleIncidentSubmit}
        />
      )}
    </div>
  )
}

