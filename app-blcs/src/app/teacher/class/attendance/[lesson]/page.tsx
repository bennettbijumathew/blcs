'use client'

import AttendanceStudentTile from "@/components/teacher/attendance/attendance-tile"
import PageHeader from "@/components/teacher/page/header"
import { ChevronLeftIcon, MagnifyingGlassIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import Cookies from "js-cookie";
import dayjs from "dayjs"

type attendanceValue = 'present' | 'absent' | 'late'

interface Student {
	studentId: string
	studentName: string
	status: attendanceValue
	notes: string
};

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export default function TeacherClassAttendanceLessonPage() {
	const [studentsArray, setStudentsArray] = useState<Student[]>([]);
	const [allStudents, setAllStudents] = useState<Student[]>([]);
	
	// Variables for the search input. 
	const [searchInput, setSearchInput] = useState<string>('');

	// Current session details
	const sessionId = useParams().lesson as string

	// Attendance session details
	const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
	const [time, setTime] = useState<string>(new Date().toTimeString().split(' ')[0].slice(0, 5));
	const [lessonType, setLessonType] = useState<string>('');
	const [roomNumber, setRoomNumber] = useState<string>('');

	// Class Details
	const classId = Cookies.get("currentClassId") || ""
	
	useEffect(() => {
		const fetchStudents = async () => {
			try {
				const response = await fetch(`${apiLink}/teacher/attendance/${classId}/${sessionId}`);

				if (response.ok) {
					const result = await response.json();

					setDate(result.details.date)
					setTime(result.details.time)
					setLessonType(result.details.lessonType)
					setRoomNumber(result.details.roomNumber)
					setAllStudents(result.students);
					setStudentsArray(result.students);
				}
			} catch (error) {
				console.error('Failed to fetch students:', error);
			}
		};
		fetchStudents();
	}, []);
		
	return (
		<div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
			<PageHeader title="Student Attendances">
				<a 
					className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
					onClick={() => 	redirect('/teacher/class/attendance', RedirectType.push)}
				>
					<ChevronLeftIcon className="size-4"/>
					<p className="text-sm sm:text-base"> Go to Lessons </p>
				</a>
			</PageHeader>
			    
			<section className="flex-1 border border-gray-400 rounded-lg p-4">
				<div className="flex flex-row justify-between mb-3 sm:mb-4 lg:mb-5">
					<div className="flex flex-col">
						<span className="font-bold inline-flex gap-x-1">
							Lesson Type: 
							<p className="font-normal">{lessonType}</p>
						</span>

						<span className="font-bold inline-flex gap-x-1">
							Room Number: 
							<p className="font-normal">{roomNumber}</p>
						</span>

						<span className="font-bold inline-flex gap-x-1">
							Date: 
							<p className="font-normal">{dayjs(`${date}T${time}`).format("dddd, MMMM D, YYYY, hh:mmA")}</p>
						</span>
					</div>

					<div className="content-center relative">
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
								setStudentsArray(allStudents.filter((student) => (
									student.studentName.toLowerCase().includes(e.target.value.toLowerCase()) == true 
								)))
							}}
						/>
					</div>
				</div>


				<div className="border border-gray-300 rounded-md overflow-x-scroll sm:overflow-auto">
					<table className="w-full">
						<thead className="bg-gray-100 border-b border-gray-300">
							<tr>
								<th className="text-left p-2 px-4">Name</th>
								<th className="text-left p-2 px-4 min-w-80 sm:min-w-60">Attendance</th>
								<th className="text-left p-2 px-4 min-w-60">Notes</th>
								<th className="text-left p-2 px-4 min-w-60">Actions</th>
							</tr>
						</thead>
							
						<tbody>  
							{studentsArray.map((student, index) => (
								<AttendanceStudentTile 
									key={index}
									studentId={student.studentId} 
									studentName={student.studentName} 
									status={student.status} 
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