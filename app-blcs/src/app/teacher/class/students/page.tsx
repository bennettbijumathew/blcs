// "use client"

// import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline"
// import PageHeader from "@/components/teacher/page/header"
// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import Cookies from "js-cookie"
// import Link from "next/link"

// interface Student {
// 	id: string,
// 	username: string,
// 	firstname: string,
// 	lastname: string,
// 	fullname: string,
// 	email: string,
// 	idnumber: string,
// 	profileimageurlsmall: string,
// 	profileimageurl: string
// }

// const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || "";

// // This is the main page that the user will see on entering the page
// export default function StudentsPage() {
// 	const [students, setStudents] = useState<Student[]>([])
// 	const [searchTerm, setSearchTerm] = useState("")
// 	const [error, setError] = useState("")

// 	useEffect(() => {
// 		async function getStudentsInClass() {
// 			// This section of the code runs when there is no issues in running that piece of code.
// 			try {
// 				const classId = Cookies.get('currentClassId') || ''
// 				const response = await fetch(`${apiLink}/class/${classId}/students`)
// 				const data = await response.json()
				
// 				if (data.length <= 0 || data.message != undefined) {
// 					setError("There are no students in the class")
// 					setStudents([])
// 					return
// 				}

// 				setStudents(data)
// 			}
			
// 			// This section of the code runs when there is an issue with the code.
// 			catch (error) {
// 				console.error(error);
// 				setError("Could not find any students in the classes")
// 				setStudents([]);
// 				return
// 			}
// 		}

// 		getStudentsInClass()
// 	}, [])

// 	if (students === undefined || students === null) {
// 		return (
// 			<div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
// 				<PageHeader title="Students">
// 					<div className="relative max-w-md">
// 						<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
						
// 						<input
// 							type="text"
// 							placeholder="Search students..."
// 							value={searchTerm}
// 							onChange={(e) => setSearchTerm(e.target.value)}
// 							className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
// 						/>
// 					</div>
// 				</PageHeader>

// 				<div className="h-full flex rounded-lg border border-gray-400 flex-col items-center justify-center">
// 					<h1 className="text-2xl font-bold text-gray-800 mb-4">Students Not Found</h1>
// 					<p className="text-gray-600 mb-6">Ask your administrator to update the students for this class</p>
// 				</div>
// 			</div>
// 		)
// 	}

// 	const filteredStudents = students.filter((student) =>
// 		student.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
// 		student.email.toLowerCase().includes(searchTerm.toLowerCase()),
// 	)

// 	return (
// 		<div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
// 			<PageHeader title="Students">
// 				<div className="relative max-w-md">
// 					<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
					
// 					<input
// 						type="text"
// 						placeholder="Search students..."
// 						value={searchTerm}
// 						onChange={(e) => setSearchTerm(e.target.value)}
// 						className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
// 					/>
// 				</div>
// 			</PageHeader>

// 			<div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
// 				<div className="border border-gray-300 rounded-lg overflow-hidden">
// 					<table className="w-full">
// 						<thead className="bg-gray-50">
// 							<tr>
// 								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// 									Student Full Name
// 								</th>
// 								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// 									Student Email
// 								</th>
// 							</tr>
// 						</thead>

// 						<tbody className="bg-white divide-y divide-gray-200">
// 							{
// 								error == "" 
// 								?
// 								filteredStudents.map((student, index) => (
// 									<tr key={index} className="hover:bg-gray-50">
// 										<td className="flex items-center gap-x-6 px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">
// 											<img
// 												src={student.profileimageurlsmall}
// 												alt={`${student.firstname} ${student.lastname}`}
// 												className="w-10 h-10 rounded-full object-cover"
// 											/>
				
// 											<Link
// 												href={`/teacher/class/students/${student.idnumber}`}
// 												className="text-emerald-600 hover:text-emerald-800 font-medium"
// 											>
// 												{student.firstname} {student.lastname}
// 											</Link>
// 										</td>

// 										<td className="px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">{student.email}</td>
// 									</tr>
// 								))
// 								:
// 								<tr>
// 									<td 
// 										colSpan={4} 
// 										className="p-4 text-center text-gray-500"
// 									>
// 										<p> {error} </p>
// 									</td>
// 								</tr>
// 							}
// 						</tbody>
// 					</table>
// 				</div>
// 			</div>
// 		</div>
// 	)
// }

"use client";

import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/teacher/page/header";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Link from "next/link";

interface Student {
  id: string;
  username: string;
  firstname: string;
  lastname: string;
  fullname: string;
  email: string;
  idnumber: string;
  profileimageurlsmall: string;
  profileimageurl: string;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || "";

// This is the main page that the user will see on entering the page
export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function getStudentsInClass() {
      try {
        const classId = Cookies.get("currentClassId") || "";
        const response = await fetch(`${apiLink}/class/${classId}/students`);
        const data = await response.json();

        if (data.length <= 0 || data.message != undefined) {
          setError("There are no students in the class");
          setStudents([]);
          return;
        }

        // Filter out teachers (adjust if API uses another field)
        const onlyStudents = data.filter(
          (user: any) => user.role !== "teacher"
        );
        setStudents(onlyStudents);
      } catch (error) {
        console.error(error);
        setError("Could not find any students in the class");
        setStudents([]);
        return;
      }
    }

    getStudentsInClass();
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Students">
        <div className="relative max-w-md">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />

          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Full Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Email
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {error === "" ? (
                filteredStudents.map((student, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="flex items-center gap-x-6 px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">
                      <img
                        src={student.profileimageurlsmall}
                        alt={`${student.firstname} ${student.lastname}`}
                        className="w-10 h-10 rounded-full object-cover"
                      />

                      <Link
                        href={`/teacher/class/students/${student.idnumber}`}
                        className="text-emerald-600 hover:text-emerald-800 font-medium"
                      >
                        {student.firstname} {student.lastname}
                      </Link>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">
                      {student.email}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    <p> {error} </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}