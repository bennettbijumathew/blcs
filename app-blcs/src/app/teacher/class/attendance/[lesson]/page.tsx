'use client'

import AttendanceStudentTile from "@/components/teacher/attendance/attendance-tile"
import PageHeader from "@/components/teacher/page/header"
import { ChevronLeftIcon, MagnifyingGlassIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline"
import { redirect, RedirectType } from "next/navigation"
import { useState, useEffect } from "react"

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
	const [studentsArray, setStudentsArray] = useState<Student[]>([]);
	const [allStudents, setAllStudents] = useState<Student[]>([]);
	
	// Variables for the search input. 
	const [searchInput, setSearchInput] = useState<string>('');
	
	// Attendance session details
	const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
	const [time, setTime] = useState<string>(new Date().toTimeString().split(' ')[0].slice(0, 5));
	const [lessonType, setLessonType] = useState<string>('');
	const [roomNumber, setRoomNumber] = useState<string>('');
	
	useEffect(() => {
		const fetchStudents = async () => {
			try {
				const response = await fetch('http://localhost:3000/teacher/attendance/students');
				if (response.ok) {
					const users = await response.json();
					const students = users.map((user: any) => ({
						id: user.ID.replace('Student::', ''),
						firstName: user.firstName || '',
						lastName: user.lastName || '',
						attended: 'Present' as attendanceStatus,
						notes: ''
					}));
					setAllStudents(students);
					setStudentsArray(students);
				}
			} catch (error) {
				console.error('Failed to fetch students:', error);
			}
		};
		fetchStudents();
	}, []);
	
	const handleSubmit = async () => {
		try {
			const attendanceData = {
				date,
				time,
				lessonType,
				roomNumber,
				students: studentsArray.map(student => ({
					studentId: student.id,
					studentName: `${student.firstName} ${student.lastName}`,
					status: student.attended.toLowerCase().replace(' ', ''),
					notes: student.notes
				}))
			};
			
			const response = await fetch('http://localhost:3000/teacher/attendance', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(attendanceData)
			});
			
			if (response.ok) {
				alert('Attendance submitted successfully!');
			} else {
				alert('Failed to submit attendance');
			}
		} catch (error) {
			alert('Error submitting attendance');
		}
	};
	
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
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
					<div>
						<label className="block text-sm font-medium mb-1">Date</label>
						<input
							type="date"
							value={date}
							onChange={(e) => setDate(e.target.value)}
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Time</label>
						<input
							type="time"
							value={time}
							onChange={(e) => setTime(e.target.value)}
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Lesson Type</label>
						<input
							type="text"
							value={lessonType}
							onChange={(e) => setLessonType(e.target.value)}
							placeholder="e.g. Mathematics"
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Room Number</label>
						<input
							type="text"
							value={roomNumber}
							onChange={(e) => setRoomNumber(e.target.value)}
							placeholder="e.g. Room 101"
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
						/>
					</div>
				</div>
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
								setStudentsArray(allStudents.filter((student) => (
									student.firstName.toLowerCase().includes(e.target.value.toLowerCase()) == true 
									||
									student.lastName.toLowerCase().includes(e.target.value.toLowerCase()) == true 
								)))
							}}
						/>
					</div>

					<button 
						className="flex justify-between rounded-md items-center min-w-50 sm:min-w-40 lg:min-w-40 p-2 pr-2.5 border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
						onClick={handleSubmit}
					>
						<PaperAirplaneIcon className="size-4"/>
						<p className="text-sm sm:text-base"> Submit </p>
					</button>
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
									onUpdate={(id, attended, notes) => {
										setStudentsArray(prev => 
											prev.map(s => s.id === id ? { ...s, attended, notes } : s)
										);
										setAllStudents(prev => 
											prev.map(s => s.id === id ? { ...s, attended, notes } : s)
										);
									}}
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