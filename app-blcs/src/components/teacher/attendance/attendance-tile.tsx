'use client'

import { useState } from "react"

// Interfaces and types used throughout the code
type attendanceStatus = 'Present' | 'Not Present' | 'Late'

interface Student {
	id: string
	firstName: string
	lastName: string
	attended: attendanceStatus
	notes: string
};

interface AttendanceStudentTileProps extends Student {
	onUpdate: (id: string, attended: attendanceStatus, notes: string) => void;
}

interface Status {
	type: attendanceStatus
	bgColor: string
};

// Array for the colors and name for the attendance statuses. 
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

export default function AttendanceStudentTile({ id, firstName, lastName, attended, notes, onUpdate }: AttendanceStudentTileProps) {
	const [selectedStatus, setSelectedStatus] = useState<attendanceStatus>(attended)
	const [studentNotes, setStudentNotes] = useState<string>(notes)

	return (
		<tr
			key={id}
			className=" border-gray-100 hover:bg-gray-50 transition-colors"
		>
			<td className="p-4">
				<h2 className="font-medium">{id}</h2>
			</td>

			<td className="p-4">
				<h2 className="font-medium">{firstName}</h2>
			</td>


			<td className="p-4">
				<h2 className="font-medium">{lastName}</h2>
			</td>


			<td className="p-4">
				<div className="h-9 flex flex-row cursor-pointer select-none">
					{statuses.map((status) => (
						status.type == selectedStatus
						?
						// If the current status matches the selected attendance status, display the selected version of button.
						<a
							key={status.type}
							onClick={() => {
								setSelectedStatus(status.type);
								onUpdate(id, status.type, studentNotes);
							}}
							className={`
								flex justify-center items-center text-center flex-1 border-1 border-r-0 last:border-r-1 border-gray-400 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors text-sm
								${status.bgColor}
								`}
						>
							{status.type}
						</a>
						:
						// If the current status does not matches the selected attendance status, display the normal version of button.
						<a
							key={status.type}
							onClick={() => {
								setSelectedStatus(status.type);
								onUpdate(id, status.type, studentNotes);
							}}
							className="flex justify-center items-center text-center flex-1 border-1 border-r-0 last:border-r-1 hover:bg-gray-100 border-gray-400 divide-x-0 first:rounded-l-md last:rounded-r-md transition-colors bg-white text-sm"
						>
							{status.type}
						</a>
					))}
				</div>
			</td>

			<td className="p-4 flex align-middle">
				<textarea 
					className="h-9 min-h-9 w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					onChange={(e) => {
						setStudentNotes(e.target.value);
						onUpdate(id, selectedStatus, e.target.value);
					}}
					value={studentNotes}
				/>
			</td>
		</tr>
	)
}