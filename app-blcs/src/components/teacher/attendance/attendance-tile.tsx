'use client'

import { useState } from "react"

type attendanceStatus = 'Present' | 'Not Present' | 'Late'

interface Student {
	id: string
	firstName: string
	lastName: string
	attended: attendanceStatus
	notes: string
};

interface Status {
	type: attendanceStatus
	bgColor: string
};

const statuses: Status[] = [
	{
		type: 'Present', 
		bgColor: 'bg-emerald-200',
	},
	{
		type: 'Not Present', 
		bgColor: 'bg-yellow-200',
	},
	{
		type: 'Late', 
		bgColor: 'bg-red-200',
	}
]

export default function AttendanceStudentTile(student: Student) {
	const [selectedStatus, setSelectedStatus] = useState<attendanceStatus>(student.attended)
	const [notes, setNotes] = useState<string>(student.notes)

	return (
		<tr
			key={student.id}
			className=" border-gray-100 hover:bg-gray-50 transition-colors"
		>
			<td className="p-4">
				<h2 className="font-medium">{student.id}</h2>
			</td>

			<td className="p-4">
				<h2 className="font-medium">{student.firstName}</h2>
			</td>


			<td className="p-4">
				<h2 className="font-medium">{student.lastName}</h2>
			</td>

			<td className="p-4 flex align-middle">
				<textarea 
					className="h-9 min-h-9 w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					onChange={(e) => setNotes(e.target.value)}
					defaultValue={notes}
				/>
			</td>

			<td className="p-4">
				<div className="h-9 flex flex-row divide-x-1 divide-gray-400 cursor-pointer select-none">
					{statuses.map((status) => (
						status.type == selectedStatus
						?
						<a
							key={status.type}
							onClick={() => setSelectedStatus(status.type)}
							className={`
									flex justify-center items-center flex-1 border-1 border-gray-400 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors
									${status.bgColor}
							`}
						>
							{status.type}
						</a>
						:
						<a
							key={status.type}
							onClick={() => setSelectedStatus(status.type)}
							className="flex justify-center items-center flex-1 border-1 hover:bg-gray-100 border-gray-400 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors bg-white"
						>
							{status.type}
						</a>
					))}
				</div>
			</td>
		</tr>
	)
}