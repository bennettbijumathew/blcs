import PageHeader from "@/components/teacher/page/header";
import { CalendarIcon, ChevronLeftIcon, ExclamationTriangleIcon, PlusIcon, UserIcon } from "@heroicons/react/24/outline";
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

        let newName = ""
        let newUsername = ""
        
        let newIncidents = []

        for (let i = 0; i < data.length; i++) {
            if (data[i].METADATA == "Details") {
				newName = `${data[i].firstName} ${data[i].lastName}`
				newUsername = data[i].ID
            }

            if (data[i].METADATA.includes("Incident::")) {
                newIncidents.push({
                    date: data[i].incidentDate,
                    message: data[i].incidentMessage,
                    type: data[i].incidentType,
                    reporter: data[i].reporterName === undefined ? "" : data[i].reporterName
                })
            }

        } 

        if (data.error != undefined) {
            redirect(`/teacher/class/students/${username}/incidents?error=${encodeURIComponent(data.error)}`);
        }

        return {
            name: newName,
            username: newUsername,
            incidents: newIncidents
        }
    }
    // This section of the code runs when there is an issue with the code.
    catch (error) {
        redirect(`/teacher/class/students/${username}/incidents?error=${encodeURIComponent("Couldn't fetch student's detail")}`);
    }
}

export default async function StudentIncidentsPage(props: IncidentPageProps) {
    // Gets the cognito username from the previous page
    const cognitoUsername = (await props.params).studentId
    const student = await getStudentDetail(cognitoUsername)

    // Read error from searchParams
    const error = (await props.searchParams)?.error;

    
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

    return (
        <div className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5">
            <PageHeader title={`${student.name} - Profile`}>
                <div className="flex flex-row gap-x-4"> 
                    <Link
                        href={`/teacher/class/students/${cognitoUsername}`}
                        className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                        <ChevronLeftIcon className="w-4 h-4" />
                        Back to Students
                    </Link>

                    <Link
                        href={`/teacher/class/students/${student.username}/createIncident`}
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
                        className="flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        href={`/teacher/class/students/${cognitoUsername}`}
                    >
                        <UserIcon className="w-4 h-4"/>
                        <p> Overview </p>
                    </Link>

                    <Link 
                        className="flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm border-emerald-500 text-emerald-600"
                        href={`/teacher/class/students/${cognitoUsername}/incidents`}
                    >
                        <ExclamationTriangleIcon className="w-4 h-4"/>
                        <p> Incidents</p>
                    </Link>
                </nav>

                <div className="p-6 space-y-6">
                    <div className="flex justify-between">
                        <h3 className="text-lg font-semibold">Behavior Incidents</h3>
                        <p className="text-gray-500">{student.incidents.length} total incidents</p>
                    </div>

                    {
                        student.incidents.map((incident, index) => (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <span
                                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(incident.type)}`}
                                    >
                                        {incident.type}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-gray-800">{incident.message}</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <CalendarIcon className="w-4 h-4" />
                                        {dayjs.unix(incident.date).format("dddd, MMMM D, YYYY")}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <UserIcon className="w-4 h-4" />
                                        Reported by {incident.reporter == "" ? "Unknown User" : incident.reporter}
                                    </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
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