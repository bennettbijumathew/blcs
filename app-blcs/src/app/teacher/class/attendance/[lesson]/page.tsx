'use client'

import AttendanceStudentTile from "@/components/teacher/attendance/attendance-tile"
import { ChevronLeftIcon, MagnifyingGlassIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType } from "next/navigation"
import { useState } from "react"

type attendanceStatus = 'Present' | 'Not Present' | 'Late'

interface Student {
	id: string
	firstName: string
	lastName: string
	attended: attendanceStatus
	notes: string
};

interface Lesson {
    classId: string
	lessonId: string
    shortname: string
    name: string 
	students: Student[]
};

const currentLesson: Lesson = {
    classId: 'c1',
	lessonId: 'l2',
	shortname: 'COS30017',
	name: 'Language Basics',
	students: [
		{
			id: '1', 
			firstName: 'Kevin', 
			lastName: 'Knowles',
			attended: 'Present',
			notes: ''
		},
		{
			id: '2', 
			firstName: 'Cameron', 
			lastName: 'Wolley',
			attended: 'Late',
			notes: ''
		},
		{
			id: '3', 
			firstName: 'Mary', 
			lastName: 'Ann Jones',
			attended: 'Not Present',
			notes: ''
		},
		{
			id: '4', 
			firstName: 'Jones', 
			lastName: 'Christie',
			attended: 'Late',
			notes: ''
		},
		{
			id: '5', 
			firstName: 'Bennett', 
			lastName: 'Biju Mathew',
			attended: 'Late',
			notes: ''
		}
	]
};

export default function TeacherClassAttendanceLessonPage() {
	const [studentsArray, setStudentsArray] = useState<Student[]>(currentLesson.students);
	
	// Variables for the search input. 
	const [searchInput, setSearchInput] = useState<string>('');
	
	return (
		<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
			<section className="flex flex-row h-fit sm:h-20 lg:h-24 p-4 justify-between items-center border border-gray-400 rounded-lg">
				<h1 className="text-lg font-bold">Attendance</h1>

				<a 
					className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
					onClick={() => 	redirect('/teacher/class/attendance', RedirectType.push)}
				>
					<ChevronLeftIcon className="size-4"/>
					<p className="text-sm sm:text-base"> Go to Lessons </p>
				</a>
			</section>
    
			<section className="flex-1 border border-gray-400 rounded-lg p-4">
				<div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
					<div className="content-center relative w-full">
						<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-4" />
	
						<input
							type="text"
							placeholder="Search for Students..."
							className="pl-10 pr-2 py-2 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
							value={searchInput}
							onChange={(e) => {
								// Sets the search input. 
								setSearchInput(e.target.value)

								// Sets the array to items that have words that match items in the students array. 
								setStudentsArray(currentLesson.students.filter((student) => (
									student.firstName.toLowerCase().includes(e.target.value.toLowerCase()) == true 
									||
									student.lastName.toLowerCase().includes(e.target.value.toLowerCase()) == true 
								)))
							}}
						/>
					</div>

					{/* TODO: Implement a way to submit the attendance sheet to the admin. */}
					<a className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer">
						<PaperAirplaneIcon className="size-4"/>
						<p className="text-sm sm:text-base"> Submit </p>
					</a>
				</div>


				<div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
					<table className="w-full">
						<thead className="bg-gray-100 border-b border-gray-300">
							<tr>
								<th className="text-left p-2 px-4 w-20">ID</th>
								<th className="text-left p-2 px-4">First Name</th>
								<th className="text-left p-2 px-4">Last Name</th>
								<th className="text-left p-2 px-4 min-w-80 sm:min-w-60">Attendance</th>
								<th className="text-left p-2 px-4 min-w-60">Notes</th>
							</tr>
						</thead>
							
						<tbody>  
							{studentsArray.map((student) => (
								<AttendanceStudentTile 
									key={student.id}
									id={student.id} 
									firstName={student.firstName} 
									lastName={student.lastName} 
									attended={student.attended} 
									notes={student.notes}
								/>
							))
							}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}