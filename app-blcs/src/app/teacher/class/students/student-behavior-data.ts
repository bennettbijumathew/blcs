// --- Interfaces ---
export interface Student {
  id: number
  name: string
  email: string
  yearLevel: number
  gender: string
  age: number
  dateOfBirth: string
  allergens: string[]
  conditions: string[]
  emergencyContacts: {
    name: string
    phone: string
    relationship: string
  }[]
  behavior: {
    detentions: number
    incidents: number
    suspensions: number
  }
  attendance: number
  overallGrade: number
}

export interface BehaviorIncident {
  id: string
  studentId: number
  type: "Detention" | "Incident" | "Suspension"
  reason: string
  date: string
  reportedBy: string
  status: "Active" | "Resolved" | "Under Review"
  timestamp: number
}

// --- Helper Functions ---
export const formatTimestampToLocal = (timestamp: number): string => {
  try {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-AU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  } catch (e) {
    console.error("Error formatting timestamp:", timestamp, e)
    return "N/A"
  }
}

// --- Dynamic Student Storage ---
let dynamicStudents: { [key: number]: Student } = {}
let dynamicIncidents: { [key: string]: BehaviorIncident } = {}
let hasBeenInitialized = false

// Load data from localStorage if available
const loadDataFromStorage = () => {
  if (typeof window !== "undefined") {
    const storedStudents = localStorage.getItem("teacherStudents")
    const storedIncidents = localStorage.getItem("teacherBehaviorIncidents")
    const initialized = localStorage.getItem("studentsInitialized")

    if (storedStudents) {
      try {
        dynamicStudents = JSON.parse(storedStudents)
      } catch (e) {
        console.error("Error parsing stored students:", e)
      }
    }

    if (storedIncidents) {
      try {
        dynamicIncidents = JSON.parse(storedIncidents)
      } catch (e) {
        console.error("Error parsing stored incidents:", e)
      }
    }

    hasBeenInitialized = initialized === "true"
  }
}

// Save data to localStorage
const saveDataToStorage = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("teacherStudents", JSON.stringify(dynamicStudents))
    localStorage.setItem("teacherBehaviorIncidents", JSON.stringify(dynamicIncidents))
    localStorage.setItem("studentsInitialized", "true")
  }
}

// Initialize with default data only on first load
const initializeDefaultData = () => {
  loadDataFromStorage()

  if (!hasBeenInitialized) {
    dynamicStudents = {
      1: {
        id: 1,
        name: "Cameron Wolley",
        email: "camwol@gmail.com",
        yearLevel: 4,
        gender: "Male",
        age: 15,
        dateOfBirth: "23/04/2010",
        allergens: ["Peanuts", "Dust"],
        conditions: ["Asthma"],
        emergencyContacts: [
          { name: "Leanne Wolley", phone: "0433687213", relationship: "Mother" },
          { name: "Christopher Wolley", phone: "0491821332", relationship: "Father" },
        ],
        behavior: { detentions: 3, incidents: 2, suspensions: 1 },
        attendance: 92,
        overallGrade: 78,
      },
      2: {
        id: 2,
        name: "Gumball Waterson",
        email: "gumball@gmail.com",
        yearLevel: 3,
        gender: "Male",
        age: 14,
        dateOfBirth: "15/08/2011",
        allergens: [],
        conditions: [],
        emergencyContacts: [{ name: "Nicole Waterson", phone: "0412345678", relationship: "Mother" }],
        behavior: { detentions: 1, incidents: 0, suspensions: 0 },
        attendance: 95,
        overallGrade: 82,
      },
      3: {
        id: 3,
        name: "Kevin Knowles",
        email: "kevin@gmail.com",
        yearLevel: 4,
        gender: "Male",
        age: 15,
        dateOfBirth: "10/12/2009",
        allergens: [],
        conditions: [],
        emergencyContacts: [{ name: "Sarah Knowles", phone: "0498765432", relationship: "Mother" }],
        behavior: { detentions: 0, incidents: 1, suspensions: 0 },
        attendance: 98,
        overallGrade: 88,
      },
      4: {
        id: 4,
        name: "Darwin Waterson",
        email: "darwin@gmail.com",
        yearLevel: 3,
        gender: "Male",
        age: 13,
        dateOfBirth: "22/06/2012",
        allergens: [],
        conditions: [],
        emergencyContacts: [{ name: "Nicole Waterson", phone: "0412345678", relationship: "Mother" }],
        behavior: { detentions: 0, incidents: 0, suspensions: 0 },
        attendance: 96,
        overallGrade: 85,
      },
      5: {
        id: 5,
        name: "Jones Christie",
        email: "jones@gmail.com",
        yearLevel: 4,
        gender: "Female",
        age: 15,
        dateOfBirth: "05/03/2010",
        allergens: ["Shellfish"],
        conditions: [],
        emergencyContacts: [{ name: "Mary Christie", phone: "0487654321", relationship: "Mother" }],
        behavior: { detentions: 2, incidents: 1, suspensions: 0 },
        attendance: 89,
        overallGrade: 76,
      },
      6: {
        id: 6,
        name: "Jimmy Neutron",
        email: "jimmy@gmail.com",
        yearLevel: 4,
        gender: "Male",
        age: 15,
        dateOfBirth: "18/07/2009",
        allergens: [],
        conditions: [],
        emergencyContacts: [{ name: "Judy Neutron", phone: "0456789123", relationship: "Mother" }],
        behavior: { detentions: 0, incidents: 0, suspensions: 0 },
        attendance: 99,
        overallGrade: 95,
      },
      7: {
        id: 7,
        name: "Bobbert Robison",
        email: "bobbert@gmail.com",
        yearLevel: 3,
        gender: "Male",
        age: 14,
        dateOfBirth: "30/11/2011",
        allergens: [],
        conditions: ["ADHD"],
        emergencyContacts: [{ name: "Linda Robison", phone: "0423456789", relationship: "Mother" }],
        behavior: { detentions: 4, incidents: 3, suspensions: 1 },
        attendance: 87,
        overallGrade: 72,
      },
    }

    dynamicIncidents = {
      "1": {
        id: "1",
        studentId: 1,
        type: "Incident",
        reason: "Disrupting class by talking loudly during lesson",
        date: "2025-01-15",
        reportedBy: "Ms. Johnson",
        status: "Resolved",
        timestamp: new Date("2025-01-15T10:30:00").getTime(),
      },
      "2": {
        id: "2",
        studentId: 1,
        type: "Detention",
        reason: "Late submission of homework assignment",
        date: "2025-01-10",
        reportedBy: "Mr. Smith",
        status: "Active",
        timestamp: new Date("2025-01-10T14:00:00").getTime(),
      },
    }

    hasBeenInitialized = true
    saveDataToStorage()
  }
}

// --- CRUD Operations ---
export const createBehaviorIncident = (
  studentId: number,
  type: "Detention" | "Incident" | "Suspension",
  reason: string,
  reportedBy = "Current Teacher",
): string => {
  initializeDefaultData()

  const id = `incident-${Date.now()}`
  const now = Date.now()

  const newIncident: BehaviorIncident = {
    id,
    studentId,
    type,
    reason,
    date: formatTimestampToLocal(now),
    reportedBy,
    status: "Under Review",
    timestamp: now,
  }

  // Add the incident
  dynamicIncidents[id] = newIncident

  // Update student behavior counts
  if (dynamicStudents[studentId]) {
    switch (type) {
      case "Detention":
        dynamicStudents[studentId].behavior.detentions += 1
        break
      case "Incident":
        dynamicStudents[studentId].behavior.incidents += 1
        break
      case "Suspension":
        dynamicStudents[studentId].behavior.suspensions += 1
        break
    }
  }

  saveDataToStorage()
  return id
}

export const updateIncidentStatus = (incidentId: string, status: "Active" | "Resolved" | "Under Review"): boolean => {
  initializeDefaultData()

  if (dynamicIncidents[incidentId]) {
    dynamicIncidents[incidentId].status = status
    saveDataToStorage()
    return true
  }
  return false
}

export const deleteIncident = (incidentId: string): boolean => {
  initializeDefaultData()

  const incident = dynamicIncidents[incidentId]
  if (incident) {
    // Decrease the student's behavior count
    const student = dynamicStudents[incident.studentId]
    if (student) {
      switch (incident.type) {
        case "Detention":
          student.behavior.detentions = Math.max(0, student.behavior.detentions - 1)
          break
        case "Incident":
          student.behavior.incidents = Math.max(0, student.behavior.incidents - 1)
          break
        case "Suspension":
          student.behavior.suspensions = Math.max(0, student.behavior.suspensions - 1)
          break
      }
    }

    delete dynamicIncidents[incidentId]
    saveDataToStorage()
    return true
  }
  return false
}

export const getAllStudents = (): Student[] => {
  initializeDefaultData()
  return Object.values(dynamicStudents).sort((a, b) => a.id - b.id)
}

export const getStudent = (studentId: number): Student | null => {
  initializeDefaultData()
  return dynamicStudents[studentId] || null
}

export const getStudentIncidents = (studentId: number): BehaviorIncident[] => {
  initializeDefaultData()
  return Object.values(dynamicIncidents)
    .filter((incident) => incident.studentId === studentId)
    .sort((a, b) => b.timestamp - a.timestamp)
}

export const getAllIncidents = (): BehaviorIncident[] => {
  initializeDefaultData()
  return Object.values(dynamicIncidents).sort((a, b) => b.timestamp - a.timestamp)
}

export const updateStudent = (studentId: number, updates: Partial<Student>): boolean => {
  initializeDefaultData()

  if (dynamicStudents[studentId]) {
    dynamicStudents[studentId] = { ...dynamicStudents[studentId], ...updates }
    saveDataToStorage()
    return true
  }
  return false
}

// --- Reset function for development/testing ---
export const resetStudentDataToDefault = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("teacherStudents")
    localStorage.removeItem("teacherBehaviorIncidents")
    localStorage.removeItem("studentsInitialized")
    hasBeenInitialized = false
    dynamicStudents = {}
    dynamicIncidents = {}
    initializeDefaultData()
  }
}

// --- Statistics Functions ---
export const getBehaviorStatistics = () => {
  initializeDefaultData()
  const students = Object.values(dynamicStudents)

  return students.reduce(
    (acc, student) => ({
      totalDetentions: acc.totalDetentions + student.behavior.detentions,
      totalIncidents: acc.totalIncidents + student.behavior.incidents,
      totalSuspensions: acc.totalSuspensions + student.behavior.suspensions,
      studentsWithIssues:
        acc.studentsWithIssues +
        (student.behavior.detentions + student.behavior.incidents + student.behavior.suspensions > 0 ? 1 : 0),
      totalStudents: acc.totalStudents + 1,
    }),
    {
      totalDetentions: 0,
      totalIncidents: 0,
      totalSuspensions: 0,
      studentsWithIssues: 0,
      totalStudents: 0,
    },
  )
}

