// TODO: Remove this once the Moodle is setup
export const dynamic = 'force-dynamic';

import Link from "next/link";
import Image from "next/image"

// Interfaces that are used throughout the code.
interface Class {
	id: string, 
	shortname: string, 
	displayname: string,
	courseimage: string
};

async function getData(studentID: number) {
	const classList: Class[] = []

	const response = await fetch(`http://localhost:3001/student/${studentID}/classes/`, {cache: "force-cache"})

	if (!response.ok) {
		return [];
	}

	const data = await response.json()
	
	for (let i = 0; i < data.length; i++) {		
		classList.push({
			id: data[i].id,
			shortname: data[i].shortname,
			displayname: data[i].displayname,
			courseimage: data[i].courseimage,
		})
	}

	return classList;
}
  
// This is the class component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default async function StudentHomeClassesView() {
	// TODO: Add proper authentication for students and their roles
	const studentID = 4;

	const classes: Class[] = await getData(studentID);

	if (classes.length == 0) {
		return (
			<>
				<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
					<h1 className="font-bold text-lg"> 
						Classes
					</h1>

					<Link 
						href="/student/classes" 
						className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
					>
						<p className="text-sm self-center select-none"> View More </p>
					</Link>
				</div>

				<div className="border border-gray-400 rounded-md flex-1 p-4 items-center justify-center align-middle flex flex-col">
					<h1 className="font-semibold text-lg w-50 text-center "> Classes not found </h1>

					<p> To find your classes, try to restart the page </p>
				</div>
			</>
		)
	}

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
			
			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
				{classes.map((item) => (
					<a 
						key={item.id}

						// TODO: Need to change this to a class link via [slug].tsx
						href="/student/classes"
					>
						<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
							<div className="content-center">
								<p className="text-sm"> 
									{item.shortname} 
								</p>

								<h2 className="text-md font-bold"> 
									{item.displayname} 
								</h2>
							</div>

							<Image 
								src={item.courseimage} 
								alt={`Class Image for ${item.shortname}`} 
								width={15} height={15} 
								className="rounded-lg h-16 w-16 object-cover"
							/>							
						</div>
					</a>
				))}
			</div>
		</>
	)
}