import ResultsTable from "@/components/guardian/child/academicprogress/results-table";
import Assignment from "@/interfaces/assignment";
import Class from "@/interfaces/class";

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
  const childName = decodeURIComponent((await props.params).childName);
  const studentMoodleId = await getStudentId(childName);
  const classes = await getClassesData(await studentMoodleId);

  for (let i = 0; i < classes.length; i++) {
    console.log(await getResults(classes[i].id.toString(), await studentMoodleId));
  }

  return (
    <div className="flex-1">     
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Academic Progress</h1> 
      {classes.map(async (classItem: Class) => {
        const results = await getResults(classItem.id.toString(), studentMoodleId);

        if (results.length === 0 || results == undefined) {}
        return (
          <ResultsTable assignments={results} title={classItem.fullname} key={classItem.id} />
        )
      })}
    </div>
  )
}