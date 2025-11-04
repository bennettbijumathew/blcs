"use client";

import { useState, useEffect } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/teacher/page/header";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

interface Student {
	firstName: string;
	lastName: string;
	moodleId: string;
	userId: string;
}

interface AttendanceRecord {
	studentId: string;
	studentName: string;
	status: "present" | "absent" | "late";
	notes: string;
}

interface AttendanceSession {
	ID: string;
	date: string;
	time: string;
	lessonType: string;
	roomNumber: string;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export default function TeacherAttendancePage() {
	const [sessions, setSessions] = useState<AttendanceSession[]>([]);
	const [showModal, setShowModal] = useState(false);
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		date: "",
		time: "",
		lessonType: "",
		roomNumber: ""
	});
	const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
	const classId = Cookies.get("currentClassId") || ""
	const router = useRouter()

	useEffect(() => {
		fetchStudents(classId);
		fetchSessions(classId);
	}, []);

	// Gets the students from the Moodle Class and places them into a student list and attendance array
	const fetchStudents = async (classId: string) => {
		try {
			const response = await fetch(`${apiLink}/teacher/attendance/${classId}/students`);
			
			if (response.ok) {
				const data = await response.json();

				setAttendance(data.map((student: Student) => ({
					studentId: student.userId,
					studentName: `${student.firstName} ${student.lastName}`,
					status: "present" as const,
					notes: ""
				})));
			}
		} 
		catch (error) {
			console.error('Error fetching students:', error);
		}
	};

	// Fetches all class sessions from DynamoDB
	const fetchSessions = async (classId: string) => {
		try {
			const response = await fetch(`${apiLink}/teacher/attendance/${classId}`);
			
			if (response.ok) {
				const data = await response.json();
				setSessions(data.filter((item: any) => item.METADATA === "Details"));
			}
		} 
		catch (error) {
			console.error('Error fetching sessions:', error);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		const payload = {
			...formData,
			students: attendance
		};
		
		console.log('Submitting attendance:', payload);

		try {
			const response = await fetch(`${apiLink}/teacher/attendance/${classId}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
				credentials: "include"
			});
			
			console.log('Response status:', response.status);

			if (response.ok) {
				await fetchSessions(classId);
				setShowModal(false);
				setFormData({ date: "", time: "", lessonType: "", roomNumber: "" });
				// Reset attendance to all present
				setAttendance(attendance.map(a => ({ ...a, status: "present" as const, notes: "" })));
			}
		} 
		catch (error) {
			console.error('Error creating attendance:', error);
		} 
		finally {
			setLoading(false);
		}
	};

	const updateAttendance = (studentId: string, field: keyof AttendanceRecord, value: string) => {
		setAttendance(prev => prev.map(a => 
			a.studentId === studentId ? { ...a, [field]: value } : a
		));
	};

	const navigateToLesson = (lessonId: string) => {
		router.push(`/teacher/class/attendance/${lessonId.replace("Session::", "")}`)
	}

	return (
		<div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
			<PageHeader title="Attendance">
				<button
					onClick={() => setShowModal(true)}
					className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
				>
				<PlusIcon className="h-4 w-4 mr-2" />
					Take Attendance
				</button>
			</PageHeader>

			<div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
				<div className="border border-gray-300 rounded-lg overflow-hidden">
					<table className="w-full">
						<thead className="bg-gray-50">
							<tr>
								<th className="text-left p-4 font-medium text-gray-700">Date</th>
								<th className="text-left p-4 font-medium text-gray-700">Time</th>
								<th className="text-left p-4 font-medium text-gray-700">Lesson Type</th>
								<th className="text-left p-4 font-medium text-gray-700">Room</th>
							</tr>
						</thead>

						<tbody>
							{sessions.length > 0 ? (
								sessions.map((session) => (
									<tr key={session.ID} className="border-b border-gray-100 hover:bg-gray-50" onClick={() => navigateToLesson(session.ID)}>
										<td className="p-4">{session.date}</td>
										<td className="p-4">{session.time}</td>
										<td className="p-4">{session.lessonType}</td>
										<td className="p-4">{session.roomNumber}</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan={4} className="p-8 text-center text-gray-500">
										No attendance sessions recorded yet.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Modal */}
			{showModal && (
				<div className="fixed inset-0 z-50 bg-gray-500/50 bg-opacity-75 flex items-center justify-center p-4">
					<div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
						<div className="p-6">
							<h3 className="text-lg font-semibold mb-4">Take Attendance</h3>
						
							<form onSubmit={handleSubmit} className="space-y-6">
								<div className="grid grid-cols-2 gap-4">
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
										<input
											type="date"
											required
											value={formData.date}
											onChange={(e) => setFormData({...formData, date: e.target.value})}
											className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
										<input
											type="time"
											required
											value={formData.time}
											onChange={(e) => setFormData({...formData, time: e.target.value})}
											className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
										/>
									</div>
								</div>

								<div className="grid grid-cols-2 gap-4">
									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">Lesson Type</label>
										<input
										type="text"
										required
										value={formData.lessonType}
										onChange={(e) => setFormData({...formData, lessonType: e.target.value})}
										className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
										placeholder="e.g., Math, English, Science"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
										<input
										type="text"
										required
										value={formData.roomNumber}
										onChange={(e) => setFormData({...formData, roomNumber: e.target.value})}
										className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
										placeholder="e.g., Room 101"
										/>
									</div>
								</div>

								<div>
									<h4 className="text-md font-medium text-gray-700 mb-3">Student Attendance</h4>

									<div className="border border-gray-300 rounded-lg overflow-hidden">
										<table className="w-full">
										<thead className="bg-gray-50">
											<tr>
											<th className="text-left p-3 font-medium text-gray-700">Student</th>
											<th className="text-left p-3 font-medium text-gray-700">Status</th>
											<th className="text-left p-3 font-medium text-gray-700">Notes</th>
											</tr>
										</thead>
										<tbody>
											{attendance.map((record, index) => (
											<tr key={index} className="border-b border-gray-100">
												<td className="p-3">{record.studentName}</td>
												<td className="p-3">
												<select
													value={record.status}
													onChange={(e) => updateAttendance(record.studentId, 'status', e.target.value)}
													className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
												>
													<option value="present">Present</option>
													<option value="late">Late</option>
													<option value="notpresent">Absent</option>
												</select>
												</td>
												<td className="p-3">
												<input
													type="text"
													value={record.notes}
													onChange={(e) => updateAttendance(record.studentId, 'notes', e.target.value)}
													className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
													placeholder="Notes (e.g., sick leave)"
												/>
												</td>
											</tr>
											))}
										</tbody>
										</table>
									</div>
								</div>

								<div className="flex gap-3 pt-4">
									<button
										type="submit"
										disabled={loading}
										className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md transition disabled:opacity-50"
									>
										{loading ? 'Saving...' : 'Save Attendance'}
									</button>

									<button
										type="button"
										onClick={() => setShowModal(false)}
										className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md transition"
									>
										Cancel
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}