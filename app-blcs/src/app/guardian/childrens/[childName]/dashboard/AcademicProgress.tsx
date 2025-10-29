import { ChartPieIcon, ChevronLeftIcon, ChevronRightIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import Assignment from "@/interfaces/assignment";
import Class from "@/interfaces/class";
import { useEffect, useState } from "react";

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

interface ProgressClientProps {
    studentId: string
}

export default function AcademicProgressClient(props: ProgressClientProps) {
    // Variables that are used to get details from Moodle
    const [moodleId, setMoodleId] = useState<string>("")
    const [currentClass, setCurrentClass] = useState<number>(0)
    const [classList, setClassList] = useState<Class[]>([])
    const [results, setResults] = useState<Assignment[]>([])

    // States that are used to handle loading and errors
    const [error, setError] = useState<string>("")
    const [loading, setLoading] = useState(true)

    // This useEffect fetches the moodleId of the current user
    useEffect(() => {  
        const getMoodleId = async () => {    
            setError("")
            setLoading(true)
            
            // Gets the moodle ID from API call through student's cognito username
            const username = props.studentId.replace("Student::", "")
            const usernameResponse = await fetch(`${apiLink}/guardian/dashboard/${username}/moodleId`)
            const usernameData = await usernameResponse.json()
            
            // Sets the error state for an error found in API response
            if (usernameData.error != undefined) {
                setError("Could not find student from Moodle")
                setLoading(false)
                return
            }

            // Sets the newly fetched moodle ID
            else {
                setMoodleId(usernameData.toString())
            }
        }

        getMoodleId()
    }, []) 

    useEffect(() => {
        const getClasses = async () => {
            // If moodle ID has not been found, set an error state
            if (moodleId == "" || moodleId == undefined) {
                setError("Could not find student from Moodle")
                setLoading(false)
                return
            } 

            // Resets loading and error State
            setError("")
            setLoading(true)

            // Grabs a list of classes from Moodle
            const response = await fetch(`${apiLink}/student/${moodleId}/classes`, {cache: "force-cache"})
            const data = await response.json()
            const classList: Class[] = []

            // Filters the code to only use the things required
            for (let i = 0; i < data.length; i++) {      
                classList.push({
                    id: data[i].id, 
                    shortname: data[i].shortname, 
                    fullname: data[i].fullname, 
                    courseimage: data[i].courseimage, 
                })
            }

            // Sets an error state for no classes in Moodle
            if (classList.length <= 0) {
                setError("Could not find any classes from Moodle")
                setLoading(false)
                return
            } 

            // Stops the loading state and sets the class list as the list from Moodle
            setClassList(classList)
            setLoading(false)
        }

        getClasses()
    }, [moodleId])


    useEffect(() => {
        async function getResults() {
            // Sets an error state for if there is no classes from Moodle
            if (classList.length <= 0) {
                setError("Child has no class in Moodle")
                setLoading(false)
                return
            }
            
            // Resets loading and error State
            setError("")
            setLoading(true)

            // Grabs results from Moodle using current class id and the user's moodle id
            const response = await fetch(`${apiLink}/class/${classList[currentClass].id}/${moodleId}/results`, {cache: "no-cache"})
            const data = await response.json()
            const studentGrades: Assignment[] = [] 
            
            // Checks if there are no grade items and returns an empty array
            if (data.gradeitems == null) {
                setResults([])
                setLoading(false)
                return
            }

            // Formats the grade items into the student's grades array
            for (let i = 0; i < data.gradeitems.length; i++) {
                if (data.gradeitems[i].itemmodule == "assign") {
                    studentGrades.push({
                        id: data.gradeitems[i].cmid,
                        title: data.gradeitems[i].itemname,    
                        gradedDate: data.gradeitems[i].gradedategraded,
                        submitDate: data.gradeitems[i].gradedatesubmitted,
                        mark: data.gradeitems[i].percentageformatted,
                    })
                }
            }
                    
            // Returns the formatted student grades.
            setResults(studentGrades)
            setLoading(false)
        }

        getResults()
    }, [currentClass])

    // Function to set
    const goToPreviousClass = () => {
        // If user goes beyond the first element, set user to the end of the array
        if (currentClass - 1 < 0) {
            setCurrentClass(classList.length - 1)
            return
        } 
        
        setCurrentClass(currentClass - 1)
    }

    const goToNextClass = () => {
        // If user goes beyond the last element, set user to the start of the array
        if (currentClass + 1 >= classList.length) {
            setCurrentClass(0)
            return
        } 

        setCurrentClass(currentClass + 1)
    }

    // Loading State
    if (loading == true) {
        return (
            <div className="bg-white p-6 rounded-lg">
                <div className="flex justify-between items-center animate-pulse">
                    <div> 
                        <span className="inline-flex gap-2 items-center">
                            <ChartPieIcon className="size-5"/>
                            <h2 className="text-lg font-semibold">Academic Progress</h2>
                        </span>

                        <p className="text-sm text-gray-600"> Loading Details... </p>
                    </div>
                </div>
            </div>        
        )
    }    
    
    // Error State
    if (error != "" && loading == false) {
        return (
            <div className="flex flex-col bg-white p-6 rounded-lg">
                <div className="flex justify-between items-center">
                    <div> 
                        <span className="inline-flex gap-2 items-center">
                            <ChartPieIcon className="size-5"/>
                            <h2 className="text-lg font-semibold">Academic Progress</h2>
                        </span>

                        <p className="text-sm text-gray-600">{error}</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
                <div> 
                    <span className="inline-flex gap-2 items-center">
                        <ChartPieIcon className="size-5"/>
                        <h2 className="text-lg font-semibold">Academic Progress</h2>
                    </span>

                    <p className="text-sm text-gray-600"> {classList[currentClass].fullname} </p>
                </div>

                <div className="space-x-1">
                    {
                        classList.length > 0 || classList.length == 1
                        ?
                        <>
                            <button 
                                className="p-2 rounded-sm bg-gray-200 cursor-pointer hover:bg-gray-300"
                                onClick={goToPreviousClass}
                            >
                                <ChevronLeftIcon className="size-4"/>
                            </button>

                            <button 
                                className="p-2 rounded-sm bg-gray-200 cursor-pointer hover:bg-gray-300"
                                onClick={goToNextClass}
                            >
                                <ChevronRightIcon className="size-4"/>
                            </button>
                        </>
                        :
                        null
                    }
                </div>
            </div>
            
            <div className="space-y-2 mt-4">
                {
                    results.length > 0
                    ?
                    results.map((item, index) => (
                        <div 
                            className="flex justify-between"
                            key={index}
                        >
                            <p className="font-semibold text-gray-600">{item.title}</p>
                            <p>{item.mark}</p>
                        </div>
                    ))
                    :
                    <p className="font-semibold text-gray-600">There are no results from this class</p>
                }
            </div>
        </div>
    )
}