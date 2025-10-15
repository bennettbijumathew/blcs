"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";

//type for teacher details
interface TeacherDetails {
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

//type for a class item
interface TeacherClass {
  classCode?: string;
  className?: string;
}

// Props for the component
interface TeacherDetailsClientProps {
  teacherData: {
    id: string;
    details: TeacherDetails;
    classes: TeacherClass[];
    other: unknown[];
  } | null;
  teacherId: string;
}

export default function TeacherDetailsClient({ teacherData, teacherId }: TeacherDetailsClientProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (!teacherData) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Teacher not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Welcome, Admin</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">Admin User</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Teacher Details</h2>
        </div>

        <div className="p-1">
          <div className="flex flex-1 flex-col m-1 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
            <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
              <div className="space-x-4">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-4 py-2 rounded cursor-pointer ${
                    isEditing
                      ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  {isEditing ? "Save" : "Edit"}
                </button>

                <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer">
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Teacher Info */}
        <div className="p-1">
          <div className="flex flex-col m-4 gap-2">
            <section className="flex items-center border border-gray-400 rounded-lg p-4 gap-4">
              <Image
                src="/"
                alt="<Portrait>"
                width={100}
                height={100}
                className="rounded-full object-cover mr-10 bg-gray-200"
              />
              <div className="flex flex-col">
                <h1 className="text-sm">
                  <span className="font-bold">Teacher Name: </span>
                  {teacherData.details.firstName} {teacherData.details.lastName}
                </h1>
                <h1 className="text-sm">
                  <span className="font-bold">Teacher ID: </span>
                  {teacherId}
                </h1>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Gender:</span>
                  <span className="text-sm">{teacherData.details.gender || "N/A"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Email:</span>
                  <span className="text-sm">{teacherData.details.email || "N/A"}</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Classes */}
        <div className="p-1">
          <div className="flex flex-col m-4">
            <section className="border border-gray-400 rounded-lg p-4">
              <div className="p-1 border-b border-gray-400">
                <h1 className="font-bold text-xl">Allocated Classes</h1>
              </div>
              <div className="space-y-4 mt-2">
                {teacherData.classes.length > 0 ? (
                  teacherData.classes.map((classItem, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm">
                        <span className="font-bold">Class Code:</span> {classItem.classCode || "N/A"}
                      </p>
                      <p className="text-sm">
                        <span className="font-bold">Class Name:</span> {classItem.className || "N/A"}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 p-3">No classes assigned</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
