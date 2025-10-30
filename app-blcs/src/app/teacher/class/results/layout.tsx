import PageHeader from "@/components/teacher/page/header";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";

// Interfaces that are used throughout the code.
interface ResultsProps {
    children?: React.ReactNode
};

interface Student {
    id: string
    firstName: string
    lastName: string
    image: string
};


const pageLink: string = "/teacher/class/results";
const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

async function getStudentsInClass(classId: string) {
    // This section of the code runs when there is no issues in running that piece of code.
    try {
        const response = await fetch(`${apiLink}/class/${classId}/students`)
        const data = await response.json()
        const studentsList: Student[] = [] 

        // Filters the data from the api call to the required information
        for (let i = 0; i < data.length; i++) { 
            studentsList.push({
                id: data[i].id,
                firstName: data[i].firstname,
                lastName: data[i].lastname,
                image: data[i].profileimageurlsmall
            })

        }

        // Sends the array back for the page to use 
        return studentsList
    }

    // This section of the code runs when there is an issue with the code.
    catch (error) {
        console.error(error);
        return [];
    }
}

export default async function TeacherClassResultsPage(props: ResultsProps) {    
    // Gets the class id from the cookies
    const cookieStore = await cookies()
    const classId = cookieStore.get('currentClassId')?.value || ''
    const students: Student[] = await getStudentsInClass(classId); 

    return (
        <>
            <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
                <PageHeader title="Results"/>
            
                <section className="flex flex-col lg:flex-row flex-1 gap-3 sm:gap-4 lg:gap-5">
                    <div className="flex flex-col flex-2 border border-gray-400 rounded-lg p-4">
                        <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
                            <h1 className="font-bold text-lg">
                                Enrolled Students 
                            </h1>
                        </div>

                        {
                            students.length > 0
                            ?
                            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
                                {students.map((student, key) => (
                                    <Link 
                                        className="flex items-center flex-row rounded-md border border-gray-300 p-3 min-h-20 cursor-pointer hover:bg-gray-100" 
                                        href={`${pageLink}/${student.id}`}
                                        key={key}
                                    >
                                        {
                                            student.image == ""
                                            ?
                                            <div
                                                className="bg-gray-300 rounded-full size-12 mr-3"
                                            />
                                            :
                                            <img 
                                                src={student.image} 
                                                className="rounded-full size-12 mr-3"
                                                alt={`Picture of ${student.firstName}`}
                                                width={20}
                                                height={20}
                                            />
                                        }
                                        <div>
                                            <h1 className="font-semibold">{student.firstName} {student.lastName}</h1>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            :
                            <div className="h-full flex flex-col items-center">
                                <h1 className="text-2xl font-bold text-gray-800">There are no students in the class</h1>
                                <p className="text-gray-600 mb-6">Contact your administrator, to see if there are any students in the class</p>
                            </div>
                        }
                    </div>

                    <div className="flex-3 border border-gray-400 rounded-lg p-4">
                        {props.children}
                    </div>
                </section>
            </div>
        </>
    );
};