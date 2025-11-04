'use client'

import Link from "next/link"
import { useState } from "react"

// Interfaces and types used throughout the code
type attendanceStatus = 'Present' | 'Absent' | 'Late'
type attendanceValue = 'present' | 'absent' | 'late'

interface Student {
	studentId: string
	studentName: string
	status: attendanceValue
	notes: string
};

interface Status {
	type: attendanceStatus
	value: attendanceValue
	bgColor: string
};

// Array for the colors and name for the attendance statuses. 
const statuses: Status[] = [
	{
		type: 'Present', 
		value: 'present',
		bgColor: 'bg-emerald-200',
	},
	{
		type: 'Late', 
		value: 'late', 
		bgColor: 'bg-yellow-200',
	},
	{
		type: 'Absent', 
		value: 'absent',
		bgColor: 'bg-red-200',
	}
]
export default function AttendanceStudentTile({ studentId, studentName, status, notes }: Student) {
	return (
		<tr
			key={studentId}
			className=" border-gray-100"
		>
			<td className="p-4">
				<h2 className="font-medium">{studentName}</h2>
			</td>

			<td className="p-4">
				<div className="h-9 flex flex-row select-none">
					{statuses.map((item) => (
						item.value == status
						?
						// If the current status matches the selected attendance status, display the selected version of button.
						<a
							key={item.type}
							className={`
								flex justify-center items-center text-center flex-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors text-sm
								${item.bgColor}
								`}
						>
							{item.type}
						</a>
						:
						// If the current status does not matches the selected attendance status, display the normal version of button.
						<a
							key={item.type}
							className="flex justify-center items-center text-center flex-1 border-1 border-r-0 last:border-r-1 border-gray-300 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors bg-white text-sm"
						>
							{item.type}
						</a>
					))}
				</div>
			</td>

			<td className="p-4 flex align-middle">
				<textarea 
					className="h-9 min-h-9 w-full cursor-not-allowed p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					defaultValue={notes}
					disabled
				/>
			</td>

			<td>
				<Link
					className="flex justify-center items-center border-gray-300 border h-9 rounded-md"
					href={`/teacher/class/students/${studentId}`}
				>
					Go to Student Profile
				</Link>
			</td>
		</tr>
	)
}