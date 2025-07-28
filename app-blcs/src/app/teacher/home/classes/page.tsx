import Link from "next/link";

// Interfaces that are used throughout the code.
interface Class {
    id: number
    shortname: string
    name: string 
    color: string
}

// Temporary variables that are used throughout the code.
const classes: Class[] = [
	{ id: 1, shortname: 'COS30017', name: 'Language Basics', color: 'bg-blue-200' },
	{ id: 2, shortname: 'COS10005', name: 'Web Development', color: 'bg-red-200' },
	{ id: 3, shortname: 'TNE10006', name: 'Computer Networks', color: 'bg-green-200' },
	{ id: 4, shortname: 'SWE20001', name: 'Agile Development', color: 'bg-yellow-200' },
	{ id: 5, shortname: 'COS20007', name: 'Object Oriented Design', color: 'bg-purple-200' },
	{ id: 6, shortname: 'COS30043', name: 'Interface Design', color: 'bg-pink-200' },
	{ id: 7, shortname: 'COS20019', name: 'Data Structures & Patterns', color: 'bg-indigo-200' },
	{ id: 8, shortname: 'INF30029', name: 'Information Security', color: 'bg-teal-200' },
	{ id: 9, shortname: 'COS10009', name: 'Intro to Programming', color: 'bg-orange-200' },
	{ id: 10, shortname: 'COS40007', name: 'AI & Machine Learning', color: 'bg-lime-200' }
];
  
// This is the class component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeClassesView() {
	return (
		<>
			<div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Classes
				</h1>

				<Link 
					href="/teacher/classes" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
					<p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>
					
			<div className="overflow-y-scroll h-100 md:h-40 lg:h-40 flex-grow">
				{classes.map((course) => (
					<a 
						key={course.id}

						// TODO: Need to change this to a class link via [slug].tsx
						href="/teacher/class"
					>
						<div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md hover:bg-gray-100 transition-colors">
							<div className="content-center">
								<p className="text-sm"> 
									{course.shortname} 
								</p>

								<h2 className="text-md font-bold"> 
									{course.name} 
								</h2>
							</div>

							<div className={`h-16 w-16 rounded-sm ${course.color}`}> </div>
						</div>
					</a>
				))}
			</div>
		</>
	)
}