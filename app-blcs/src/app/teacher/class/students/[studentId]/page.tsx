import PageHeader from "@/components/teacher/page/header";
import StudentOverview from "@/components/teacher/students/student-overview";
import { CalendarIcon, ChevronLeftIcon, ExclamationTriangleIcon, PhoneIcon, PlusIcon, UserIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import Link from "next/link";
import { redirect } from "next/navigation";



interface IncidentPageProps {
    params: Promise<{ studentId: string }>,
    searchParams?: { [key: string]: string | string[] | undefined };
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

async function getStudentDetail(username: string) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const response = await fetch(`${apiLink}/teacher/classes/${username}/details`)
    const data = await response.json()

    let newDetails = {
      username: "",
      firstName: "",
      lastName: "",
      moodleId: "",
      birthDate: 0
    }
    
    let newIncidents = []
    let newGuardians = []
    let newConditions = []

    for (let i = 0; i < data.length; i++) {
      if (data[i].METADATA == "Details") {
        newDetails = {
          username: data[i].ID.replace("Student::", ""),
          firstName: data[i].firstName,
          lastName: data[i].lastName,
          moodleId: data[i].moodleId,
          birthDate: data[i].birthDate
        }
      }
      else if (data[i].METADATA.includes("Incident::")) {
        newIncidents.push({
          date: data[i].incidentDate,
          message: data[i].incidentMessage,
          type: data[i].incidentType,
          reporter: data[i].reporterName === undefined ? "" : data[i].reporterName
        })
      }
      else if (data[i].METADATA.includes("Guardian::")) {
        newGuardians.push(data[i].METADATA)
      }
      else if (data[i].METADATA.includes("Condition::")) {
        newConditions.push({
          condition: data[i].conditions,
          planOfAction: data[i].planOfAction
        })
      }
    } 

    if (newDetails.username == "" || newDetails.firstName == "" || newDetails.lastName == "") {
      return null
    }

    if (data.error != undefined) {
      redirect(`/teacher/class/students/${username}/incidents?error=${encodeURIComponent(data.error)}`);
    }

    return {
      details: newDetails,
      incidents: newIncidents,
      guardians: newGuardians,
      conditions: newConditions
    }
  }
  // This section of the code runs when there is an issue with the code.
  catch (error) {
    redirect(`/teacher/class/students/${username}/incidents?error=${encodeURIComponent("Couldn't fetch student's detail")}`);
  }
}

async function getGuardiansOfStudent(guardianIds: string[]) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const guardians = []

    for (let i = 0; i < guardianIds.length; i++) {
      const response = await fetch(`${apiLink}/teacher/classes/${guardianIds[i]}/parentDetails`)
      const data = await response.json()

      if (data.error == undefined) {
        guardians.push({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phoneNumber: data.phoneNumber
        })
      }
    }
    
    return guardians
  }
  // This section of the code runs when there is an issue with the code.
  catch (error) {
    console.error(error)
    return [];
  }
}


export default async function StudentIncidentsPage(props: IncidentPageProps) {
  // Gets the cognito username from the previous page
  const cognitoUsername = (await props.params).studentId
  const student = await getStudentDetail(cognitoUsername)

  // Shows an error message for an unfound student.
  if (student === null) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
        <h1 className="text-2xl font-bold text-gray-800 mb-2"> Student Not Found </h1>
        <p> Please head back to the Students page. </p>

        <Link
          href={`/teacher/class/students`}
          className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Students
        </Link>
      </div>
    )
  }
  
  const guardianOfStudent = await getGuardiansOfStudent(student.guardians)

  // Read error from searchParams
  const error = (await props.searchParams)?.error;

  return (
    <div className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5">
      <PageHeader title={`${student.details.firstName} - Profile`}>
          <div className="flex flex-row gap-x-4"> 
              <Link
                  href={`/teacher/class/students/${cognitoUsername}`}
                  className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                  <ChevronLeftIcon className="w-4 h-4" />
                  Back to Students
              </Link>

              <Link
                  href={`/teacher/class/students/${student.details.username}/createIncident`}
                  className="px-4 py-2 text-black border bg-red-200 hover:bg-red-300 border-red-300 rounded-md transition-colors flex items-center gap-2"
              >
                  <PlusIcon className="w-4 h-4" />
                  Report Student
              </Link>
          </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg bg-white">
          {/* Tab Navigation */}
          <nav className="border-b border-gray-200 flex space-x-8 px-6 pt-4">
            <Link 
              className="flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm border-emerald-500 text-emerald-600"
              href={`/teacher/class/students/${cognitoUsername}`}
            >
              <UserIcon className="w-4 h-4"/>
              <p> Overview </p>
            </Link>

            <Link 
              className="flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              href={`/teacher/class/students/${cognitoUsername}/incidents`}
            >
              <ExclamationTriangleIcon className="w-4 h-4"/>
              <p> Incidents</p>
            </Link>
          </nav>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Basic Info Card */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                      <UserIcon className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900">{student.details.firstName} {student.details.lastName}</h2>
                      <p className="text-gray-600">Student ID: {student.details.username}</p>
                    </div>

                    {/* Heads to their results page using their Moodle ID */}
                    <Link
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm transition-colors" 
                      href={`/teacher/class/results/${student.details.moodleId}`}
                    >
                      View Grades
                    </Link>
                  </div>

                  <div className="text-sm">
                    {/* Formats the user's date of birth from epoch time to string */}
                    <div>
                      <span className="font-medium pr-1">Date of Birth:</span> 
                      {dayjs.unix(student.details.birthDate).format("dddd, MMMM D, YYYY")}
                    </div>

                    <div>
                      {/* Calulates the age from the difference of today and date of birth */}
                      <span className="font-medium pr-1">Age:</span> 
                      {`${dayjs.unix(student.details.birthDate).diff(dayjs(), "year")} years and
                      ${dayjs.unix(student.details.birthDate).diff(dayjs(), "months")} months`}
                    </div>
                  </div>
                </div>

                {/* Medical Info */}
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-semibold mb-3 text-red-800">Medical Information</h4>
                  <div className="space-y-2 text-sm">
                    
                    {/* Loops through each condition that the student has */}
                    {student.conditions.map((item, index) => (
                      <div key={index}>
                        <p> Condition: {item.condition} </p>
                        <p> Plan of Action: {item.planOfAction} </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency Contacts */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold mb-3 text-blue-800">Emergency Contacts</h4>
                  <div className="space-y-3">

                    {/* Loops through each guardian that the student is related */}
                    {guardianOfStudent.map((contact, index) => (
                      <div key={index} className="flex items-center space-x-3 text-sm">
                        <PhoneIcon className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-semibold">{contact.firstName} {contact.lastName}</p>
                          <p className="text-gray-600">{contact.phoneNumber}</p>
                          <p className="text-gray-600">{contact.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Behavior Summary */}
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold mb-3 text-yellow-900">Incident Overview</h4>

                  <StudentOverview 
                    numOfDetentions={student.incidents.filter((item) => item.type == "Detention").length} 
                    numOfIncidents={student.incidents.filter((item) => item.type == "Incident").length} 
                    numOfSuspensions={student.incidents.filter((item) => item.type == "Suspension").length} 
                  />
              </div>
            </div>
          </div>
        </div>

      {/* Message that shows when an error exists in the search parameters */}
      {
        error != undefined
        ?
        <div className="w-full bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          <h1 className="font-bold block">Error</h1>
          <p className="text-sm mt-1">{error}</p>
        </div>
        :
        null
      }
    </div>
  )
}