import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline"

interface Student {
	id: string
	firstName: string
	lastName: string
}

interface Class {
    id: string
    shortname: string
    name: string 
}

const currentClass: Class = {
	id: 'c1',
	shortname: 'COS30017',
	name: 'Language Basics'
}

const students: Student[] = [
	{
		id: '1', 
		firstName: 'Bennett', 
		lastName: 'Biju Mathew'
	},
	{
		id: '2', 
		firstName: 'Bennett', 
		lastName: 'Biju Mathew'
	},
	{
		id: '3', 
		firstName: 'Bennett', 
		lastName: 'Biju Mathew'
	},
	{
		id: '4', 
		firstName: 'Bennett', 
		lastName: 'Biju Mathew'
	},
	{
		id: '5', 
		firstName: 'Bennett', 
		lastName: 'Biju Mathew'
	},
] 

export default function test() {
	return (
		<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
			<section className="flex flex-col h-fit sm:h-20 lg:h-24 p-4 justify-center border border-gray-400 rounded-lg">
				<h1 className="text-lg font-bold">Class Attendance</h1>
				<p className="text-sm">{currentClass.shortname} - {currentClass.name} </p>
			</section>
    
			<section className="flex-1 border border-gray-400 rounded-lg p-4">
				<div className="flex w-80 mb-4">
					<a>
						<div className="h-full p-2 text-center border border-gray-400 rounded-l-md hover:bg-gray-100 transition-colors cursor-pointer">
							<ArrowLeftIcon className="size-6"/>
						</div>
					</a>

					<div className="w-full p-2 border-t border-b border-gray-400"> 
						<p className="font-bold text-center"> Date </p>
					</div>

					<a>
						<div className="h-full p-2 border border-gray-400 rounded-r-md hover:bg-gray-100 transition-colors cursor-pointer">
							<ArrowRightIcon className="size-6"/>
						</div>
					</a>
				</div>

				<div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
					<table className="w-full">
						<thead className="bg-gray-100 border-b border-gray-300">
							<tr>
								<th className="text-left p-2 px-4">Student</th>
								<th className="text-left p-2 px-4">Attendance</th>
								<th className="text-left p-2 px-4">Student</th>
							</tr>
						</thead>
							
						<tbody>  
							{students.map((student) => (
								<tr
									key={student.id}
									className="w-20 border-gray-100 hover:bg-gray-50 transition-colors"
								>
									<td className="p-4">
										<h2 className="font-medium">{student.firstName} {student.lastName}</h2>
									</td>

									<td className="p-4">
										<select>
											<option> Present </option>
											<option> Not Present </option>
											<option> Late </option>
										</select>
									</td>

									<td className="p-4">
										<select>
											<option> Present </option>
											<option> Not Present </option>
											<option> Late </option>
										</select>
									</td>
								</tr>
							))
							}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}