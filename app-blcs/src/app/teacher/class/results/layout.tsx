import PageHeader from "@/components/teacher/page/header";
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

        console.log(data)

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
    // Ensures that a query is passed through so that the array can be filtered. 
    const classId = "9";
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
                                        <Image 
                                            src={student.image} 
                                            className="rounded-full size-12 mr-3"
                                            alt={`Picture of ${student.firstName}`}
                                            width={20}
                                            height={20}
                                            // priority={true}
                                        />
                                    }
                                    
                                    <div>
                                        <h1 className="font-semibold">{student.firstName} {student.lastName}</h1>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex-3 border border-gray-400 rounded-lg p-4">
                        {props.children}
                    </div>
                </section>
            </div>
        </>
    );
};