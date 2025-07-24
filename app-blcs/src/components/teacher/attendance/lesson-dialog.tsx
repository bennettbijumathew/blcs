'use client'

import { addLessons } from "@/app/teacher/class/attendance/page";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

// Interface for props that are received from the parent component.
// The props take the dialog's open state and the function to toggle the dialog's open state.
interface LessonDialogProps {
    isDialogOpen: boolean
    toggleDialog: () => void
}

const roomTypes = ['Workshop', 'Lesson'];

export default function AddLessonDialog({isDialogOpen, toggleDialog}: LessonDialogProps) {
	const [timeInput, setTimeInput] = useState<string>('');
	const [dateInput, setDateInput] = useState<string>('');
	const [typeInput, setTypeInput] = useState<string>(roomTypes[0]);
	const [roomInput, setRoomInput] = useState<string>('');

	const handleSubmit = (e: React.FormEvent) => {
			// Prevent default form submission.
			e.preventDefault(); 
			
			// Adds the lesson into the lessons list.
			addLessons(timeInput, dateInput, typeInput, roomInput);

			// Hides the dialog from the screen.
			toggleDialog();
	}

	return (
		<div 
			// Hides the dialog from the screen, when user presses outside the dialog.
			onClick={toggleDialog}
			className={`${isDialogOpen == true ? 'flex' : 'hidden'} flex-col justify-center items-center fixed inset-0 bg-gray-900/5 z-50`}			
		>
			<form 
				// Prevents the user from leaving the dialog. 
				onClick={(e) => e.stopPropagation()}
				onSubmit={handleSubmit}
				className="flex flex-col w-80 bg-white border border-gray-400 rounded-lg p-4 gap-3 sm:gap-4 lg:gap-5"
			>	
				<div className="flex justify-between items-center h-fit border-b-2 pb-3 border-gray-500">
					<h1 className="font-bold text-lg"> 
						Add Lesson
					</h1>

					<a
						onClick={toggleDialog}
						className="flex border border-gray-300 px-1 rounded-sm hover:bg-gray-100 transition-colors cursor-pointer"
					>
						<XMarkIcon className="size-5"/>
					</a>
				</div>

				<div className="">
					<p> Set a time for the lesson </p>

					<input 
						required
						aria-required
						type="time"
						value={timeInput}
						onChange={(e) => setTimeInput(e.target.value)}
						className="w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div>
					<p> Set a day for the lesson </p>

					<input 
						required
						aria-required
						type="date"
						value={dateInput}
						onChange={(e) => setDateInput(e.target.value)}
						className="w-full p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div>
					<p> Choose a lesson type </p>

					<select 
						required
						aria-required
						className="w-full px-0.5 p-1.5 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
						value={typeInput}
						onChange={(e) => setTypeInput(e.target.value)}
					>
						{roomTypes.map((type) => (
							<option key={type}>{type}</option>
						))}
					</select>
				</div>

				<div>
					<p> Set a room for the lesson </p>

					<input 
						required
						aria-required
						type="text"
						placeholder="Enter Room Number"
						value={roomInput}
						onChange={(e) => setRoomInput(e.target.value)}
						className="w-full px-1.5 p-1 hover:bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
					/>
				</div>

				<div className="text-center mb-1">
					<button 
						type="submit"
						className="text-center w-30 border border-gray-300 p-1 rounded-sm hover:bg-gray-100 transition-colors cursor-pointer"
					>
						Add Lesson
					</button>
				</div>
			</form>  
		</div>
	)
}