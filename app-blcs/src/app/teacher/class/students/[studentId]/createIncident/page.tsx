
import { CheckIcon, ChevronLeftIcon, XMarkIcon } from "@heroicons/react/24/outline"
import PageHeader from "@/components/teacher/page/header"
import Link from "next/link"
import StudentOverview from "@/components/teacher/students/student-overview"
import { cookies } from "next/headers";
import Form from "next/form";
import dayjs from "dayjs";
import { redirect } from "next/navigation";

interface Detail {
  username: string,
  firstName: string,
  lastName: string,
}

interface Incident {
  date: number,
  message: string,
  type: string,
  reporter: string
}

interface IncidentFormProps {
    params: Promise<{ studentId: string }>,
    searchParams?: { [key: string]: string | string[] | undefined };
}

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

const addNewIncident = async (formData: FormData) => {
	"use server"

	const cookieStore = await cookies()

	const newIncident = {
		id: formData.get("username") || "",
		date: dayjs().unix(),
		message: formData.get("reason") || "",
		type: formData.get("type") || ""
	}
	
	// Posts the new announcement with user's credentials and formatted data.
    const response = await fetch(`${apiLink}/teacher/classes/postBehaviour`, {
        method: "POST",
        headers: {
            Authorization: `${cookieStore.get("cognitoIdToken")?.value}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newIncident),
        credentials: "include"
    });

    // If the announcement has been posted, head to the students list
    if (await response.status == 201) {
        const username = formData.get("username")?.toString().replace("Student::", "")
        redirect(`/teacher/class/students/${username}`)
    }	

    // Redirects the user to the same page with an error message
    else {
        const username = formData.get("username")?.toString().replace("Student::", "")
        const newError = await response.json()
        redirect(`/teacher/class/students/${username}/createIncident?error=${encodeURIComponent(newError.error)}`);
    }
}

async function getStudentDetail(username: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/teacher/classes/${username}/incidents`)
        const data = await response.json()

        const details = data.details as Detail
        const incidents = data.incidents as Incident[]

        return {details, incidents} 
    }
    // This section of the code runs when there is an issue with the code.
    catch (error) {
        redirect(`/teacher/class/students/${username}/incidents?error=${encodeURIComponent("Couldn't fetch student's detail")}`);
    }
}


export default async function BehaviorIncidentForm(props: IncidentFormProps) {
    // Gets the cognito username from the previous page
    const cognitoUsername = (await props.params).studentId
    const {details, incidents}  = await getStudentDetail(cognitoUsername)

    // Read error from searchParams
    const error = (await props.searchParams)?.error;

	// Shows an error message for an unfound student.
	if (details == undefined || incidents == undefined) {
		return (
			<div className="flex-1 flex flex-col items-center justify-center space-y-6 border border-gray-400 rounded-lg p-6 bg-white">
				<h1 className="text-2xl font-bold text-gray-800 mb-2">Student Not Found</h1>
				<p>Please head back to the Students page.</p>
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
            <PageHeader title={`Add new incident for ${details.firstName} ${details.lastName}`}>
                <Link
                    href={`/teacher/class/students/${cognitoUsername}`}
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Students
                </Link>

            </PageHeader>

            <div className="flex-1 flex gap-x-3 sm:gap-x-4 lg:gap-x-5"> 
                <Form
                    action={addNewIncident}
                    className="space-y-4 items-center flex-1 border border-gray-400 rounded-lg p-4"
                >
					<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
						<h2 className="font-bold text-lg"> 
							Report a Incident
						</h2>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Student:</label>
						<p className="w-full px-3 p-2 border bg-gray-100 border-gray-300 rounded-md hover:cursor-not-allowed"> {details.firstName} {details.lastName} </p>
						<input 
							name="username"
							aria-disabled
							className="hidden"
							defaultValue={details.username}
						/>
					</div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Type:</label>
                        <select
                            name="type"
                            defaultValue={"Incident"}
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
                            name="reason"
                            placeholder="Describe the incident in detail..."
                            className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        />
                    </div>
                    
                    <div className="flex gap-4 pt-4 justify-center">
                        <button
                            type="submit"
                            className="disabled:cursor-not-allowed cursor-pointer flex items-center gap-2 bg-green-700 hover:bg-green-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors"
                        >
                            <CheckIcon className="w-4 h-4" />
                            Submit
                        </button>

                        <Link
                            href={`/teacher/class/students/`}
                            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-md transition-colors cursor-pointer"
                        >
                            <XMarkIcon className="w-4 h-4" />
                            Cancel
                        </Link>
                    </div>
                </Form>

                <div className="flex-1 border border-gray-400 rounded-lg p-4">
                    <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                        <h2 className="font-bold text-lg"> 
                            {/* Ensures that formatting of the user's name is correct */}
                            {
                                details.lastName.at(-1)?.toLowerCase() == "s"
                                ?
                                `Overview of ${details.firstName} ${details.lastName}' Behaviour`
                                :
                                `Overview of ${details.firstName} ${details.lastName}'s Behaviour`
                            }
                        </h2>
                    </div>

					<StudentOverview 
                        numOfDetentions={incidents.filter((item) => item.type == "Detention").length} 
                        numOfIncidents={incidents.filter((item) => item.type == "Incident").length} 
                        numOfSuspensions={incidents.filter((item) => item.type == "Suspension").length} 
					/>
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