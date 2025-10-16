<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/communication/page.tsx
"use client";
=======
// Frontend Code
// "use client"

// import { UserIcon } from "@heroicons/react/24/outline"

// // Mock data for Cameron Wolley
// const studentData = {
//   id: 1,
//   name: "Cameron Wolley",
//   yearLevel: 4,
//   age: 9,
//   class: "Intermediate Level",
// }

// const teachers = [
//   {
//     id: 1,
//     name: "Ms. Rahman",
//     subject: "Bengali Language",
//     email: "s.rahman@blcs.edu",
//     phone: "+44 20 7946 0958",
//     avatar: "SR",
//   },
//   {
//     id: 2,
//     name: "Mr. Ahmed",
//     subject: "Cultural Studies",
//     email: "m.ahmed@blcs.edu",
//     phone: "+44 20 7946 0959",
//     avatar: "MA",
//   },
//   {
//     id: 3,
//     name: "Ms. Khan",
//     subject: "Mathematics",
//     email: "f.khan@blcs.edu",
//     phone: "+44 20 7946 0960",
//     avatar: "FK",
//   },
// ]

// export default function ParentCommunicationPage() {
//   return (
//     <div className="flex-1 overflow-hidden">
//       <main className="overflow-y-auto pt-4">
//         <div className="w-full lg:max-w-7xl lg:mx-auto">
//           <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Communication</h1>

//           <div className="bg-white rounded-lg shadow-sm border">
//             <div className="p-6">
//               <div className="space-y-4">
//                 <div className="flex items-center gap-2 mb-6">
//                   <UserIcon className="w-5 h-5 text-emerald-600" />
//                   <h3 className="text-lg font-semibold">{studentData.name}&apos;s Teachers</h3>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {teachers.map((teacher) => (
//                     <div
//                       key={teacher.id}
//                       className="bg-gray-50 rounded-lg border p-6 hover:shadow-md transition-shadow"
//                     >
//                       <div className="flex items-center space-x-4 mb-4">
//                         <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
//                           <span className="text-emerald-700 font-bold">{teacher.avatar}</span>
//                         </div>
//                         <div>
//                           <h4 className="font-semibold text-gray-900">{teacher.name}</h4>
//                           <p className="text-sm text-gray-600">{teacher.subject}</p>
//                         </div>
//                       </div>

//                       <div className="space-y-2 text-sm text-gray-600">
//                         <div className="flex items-center gap-2">
//                           <span className="font-medium">Email:</span>
//                           <span>{teacher.email}</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <span className="font-medium">Phone:</span>
//                           <span>{teacher.phone}</span>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   )
// }


//Backend connected Code!
export const dynamic = "force-dynamic"
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/communication/page.tsx

import { useEffect, useState } from "react";
import { UserIcon } from "@heroicons/react/24/outline";
import Cookies from "js-cookie";

interface Teacher {
  userId: string
  firstName: string
  lastName: string
  email: string
<<<<<<< HEAD:app-blcs/src/app/guardian/childrens/[childName]/communication/page.tsx
}

export default function ParentCommunicationPage() {
  const [studentId, setStudentId] = useState<string | null>(null);
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId") ?? null;
    setStudentId(selectedChildId);
  }, []);

  useEffect(() => {
    if (!studentId) return;

    const fetchTeachers = async () => {
      try {
        const res = await fetch(`http://localhost:3000/guardian/communication/${studentId}`);
        const data = await res.json();
        setTeachers(data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTeachers();
  }, [studentId]);
=======
}

// Mock data for Cameron Wolley
const studentData = {
  id: 1,
  name: "Cameron Wolley",
  yearLevel: 4,
  age: 9,
  class: "Intermediate Level",
}

const apiLink = "http://localhost:3000"

async function getTeachersData(): Promise<Teacher[]> {
  try {
    const response = await fetch(`${apiLink}/guardian/communication`)
    const data = await response.json()
    return data || []
  } catch (error) {
    console.error(error)
    return []
  }
}

export default async function ParentCommunicationPage() {
  const teachers: Teacher[] = await getTeachersData()
>>>>>>> announcements-backend:app-blcs/src/app/guardian/[childId]/communication/page.tsx

  return (
    <div className="flex-1 overflow-hidden">
      <main className="overflow-y-auto pt-4">
        <div className="w-full lg:max-w-7xl lg:mx-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Communication</h1>

          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <UserIcon className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-lg font-semibold">{studentId}&apos;s Teachers</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {teachers.map((teacher) => (
                    <div
                      key={teacher.userId}
                      className="bg-gray-50 rounded-lg border p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                          <span className="text-emerald-700 font-bold">
                            {teacher.firstName?.charAt(0)}
                            {teacher.lastName?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {teacher.firstName} {teacher.lastName}
                          </h4>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Email:</span>
                          <span>{teacher.email}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {teachers.length === 0 && (
                  <div className="text-center py-8">
                    <div className="text-gray-500">No teachers found</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}