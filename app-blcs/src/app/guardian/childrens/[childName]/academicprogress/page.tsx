import ResultsTable from "@/components/guardian/child/academicprogress/results-table";
import Assignment from "@/interfaces/assignment";
import Class from "@/interfaces/class";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

interface PageProps {
  params: Promise<{ childName: string }>;
}

async function getStudentId(username: string) { 
  const response = fetch(`${apiLink}/guardian/dashboard/${username}/moodleId`)
  const data = await (await response).json()
  return data
}

// This function fetches the classes data from Moodle through the ExpressJS API Route.
async function getClassesData(studentId: string) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const response = await fetch(`${apiLink}/student/${studentId}/classes`)
    const data = await response.json()
    const classList: Class[] = []

    for (let i = 0; i < data.length; i++) {      
      classList.push({
        id: data[i].id, 
        shortname: data[i].shortname, 
        fullname: data[i].fullname, 
        courseimage: data[i].courseimage, 
      })
    }
    
    return data;
  } 
  
  // This section of the code runs when there is an issue with the code.
  catch (error) {
    console.error(error);
    return [];
  }
}


// This function gets the results of a student in a class from the ExpressJS API Route.
async function getResults(classId: string, userId: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/class/${classId}/${userId}/results`)
        const data = await response.json()
        const studentGrades: Assignment[] = [] 
        
        // Checks if there are no grade items and returns an empty array
        if (data.gradeitems == null) {
            return []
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
        return studentGrades
    }

    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}

export default async function AcademicProgress(props: PageProps) {
  // Removes identifer prefix and decodes the child name from the URL parameter
  const childName = decodeURIComponent((await props.params).childName).replace("Student::", "");
  const studentMoodleId = await getStudentId(childName);
  const classes = await getClassesData(await studentMoodleId);
  
  // Handles if the student is not registered to Moodle
  if (studentMoodleId === null || studentMoodleId.error !== undefined) {
    return (
      <div className="flex-1">      
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Academic Progress</h1>

        <div className="bg-red-200 p-6 rounded-lg shadow flex items-center gap-x-4">
          <ExclamationTriangleIcon className="h-8 w-8 text-gray-800" />

          <div> 
            <h2 className="font-semibold"> {studentMoodleId.error} </h2>
            <p> Has your child logged into Moodle? </p>
          </div>
        </div>
      </div>  
    )
  }

  // Handles if the student has no classes in Moodle
  if (classes.length <= 0 || classes == null || classes.error !== undefined) {
    return (
      <div className="flex-1">      
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Academic Progress</h1>

        <div className="bg-red-200 p-6 rounded-lg shadow flex items-center gap-x-4">
          <ExclamationTriangleIcon className="h-8 w-8 text-gray-800" />

          <div> 
            <h2 className="font-semibold"> {classes.error} </h2>
            <p> Your child has no allocated Classes from Moodle </p>
          </div>
        </div>
      </div>  
    )
  }

  return (
    <div className="flex-1">     
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Academic Progress</h1> 

      {/* This gets the classes and results for each of the classes */}
      {classes.map(async (classItem: Class) => {
        const results = await getResults(classItem.id.toString(), studentMoodleId);

        return (
          <ResultsTable assignments={results} title={classItem.fullname} key={classItem.id} />
        )
      })}
    </div>
  )
}