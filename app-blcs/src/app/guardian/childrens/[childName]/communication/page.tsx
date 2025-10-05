"use client";

import { useEffect, useState } from "react";
import { UserIcon } from "@heroicons/react/24/outline";
import Cookies from "js-cookie";

interface Teacher {
  userId: string
  firstName: string
  lastName: string
  email: string
}

export default function ParentCommunicationPage() {
  const [studentId, setStudentId] = useState<string | null>(null);
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId");
    setStudentId(selectedChildId || "student#1");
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
