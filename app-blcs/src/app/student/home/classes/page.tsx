// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import ClassTile from "@/components/common/class/class-tile";
import Class from "@/interfaces/class";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";

  
const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// This function fetches the classes data from Moodle through the ExpressJS API Route.
async function getClassesData(studentId: string) {
	// This section of the code runs when there is no issues in running that piece of code.
	try {
		const response = await fetch(`${apiLink}/student/${studentId}/classes`, {cache: "force-cache"})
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
		
		return classList;
	} 
	
	// This section of the code runs when there is an issue with the code.
	catch (error) {
		return [];
	}
}   

// This is the class component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default async function HomeClassesView() {
  	const cookieStore = await cookies()
  	const studentId = cookieStore.get('moodleId')?.value || ''
	const classes: Class[] = await getClassesData(studentId)

	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Classes
				</h1>

				<Link 
					href="/student/class-list" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
					<p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>
			
				{
					classes.length > 0 
					?
					(<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
						{classes.map((item) => (
							<ClassTile
								key={item.id}
								href="/student/classes"
								classId={item.id}
								title={item.fullname}
							>
								<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
									<div className="content-center">
										<p className="text-sm"> 
											{item.shortname} 
										</p>

										<h2 className="text-md font-bold"> 
											{item.fullname} 
										</h2>
									</div>

									<Image 
										src={item.courseimage} 
										alt={`Class Image for ${item.shortname}`} 
										width={15} height={15} 
										className="rounded-lg h-16 w-16 object-cover"
									/>							
								</div>
							</ClassTile>
						))}
					</div>)
					:
					<div className="flex-1 p-4 items-center justify-center align-middle flex flex-col">
						<h1 className="font-bold text-lg">Classes not found</h1>
						<p>You don't have any classes in Moodle</p>
						<p>Ask your administrator to enrol you into some classes</p>
					</div>
				}
		</>
	)
}
