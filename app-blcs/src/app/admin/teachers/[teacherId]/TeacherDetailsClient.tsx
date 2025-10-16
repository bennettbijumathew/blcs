"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";

interface TeacherDetailsClientProps {
  teacherData: any;
  teacherId: string;
}

export default function TeacherDetailsClient({ teacherData, teacherId }: TeacherDetailsClientProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Format date from timestamp
  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "N/A";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString();
  };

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

  const classNames = ["Math", "English", "Chemistry", "Bengali"];
  const classCodes = ["M1123", "E2345", "C457", "B643"];
  const classGrade = ["12", "11", "10", "9"];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      {/* Main Content */}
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
                    isEditing ? "bg-emerald-700 hover:bg-emerald-800 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"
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

        <div className="p-1">
          <div className="flex flex-col m-4 gap-2">
            <section className="flex items-center border border-gray-400 rounded-lg p-4 gap-4">
              <Image
                src={"/"}
                alt="<Portrait>"
                width={100}
                height={100}
                className="rounded-full object-cover mr-10 bg-gray-200"
              />
              <div className="flex flex-col">
                <h1 className="text-sm">
                  <span className="font-bold">Teacher Name: </span>
                  {teacherData.details?.firstName} {teacherData.details?.lastName}
                </h1>
                <h1 className="text-sm">
                  <span className="font-bold">Teacher ID: </span>
                  {teacherId}
                </h1>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Gender:</span>
                  <span className="text-sm">{teacherData.details?.gender || "N/A"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Email:</span>
                  <span className="text-sm">{teacherData.details?.email || "N/A"}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
        
        <div className="p-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="flex flex-col m-4 gap-5">
              {/* Emergency Contact Information - Placeholder since not in DB */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <p className="font-bold text-xl">Emergency Contact Information</p>
                </div>
                <p className="text-sm p-1 mt-2 text-gray-500">No emergency contact information available</p>
              </section>

              {/* Contact Information */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Contact Information</h1>
                </div>
                <p className="text-sm p-1 mt-2">
                  Email: {teacherData.details?.email || "N/A"}
                </p>
                <p className="text-sm p-1">
                  Phone Number: {teacherData.details?.phoneNumber || "N/A"}
                </p>
              </section>

              {/* Medical Information */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Medical Information</h1>
                </div>
                <p className="text-sm p-1 mt-2">
                  Date of Birth: {formatDate(teacherData.details?.birthDate)}
                </p>
                <p className="text-sm p-1 text-gray-500">
                  No additional medical information available
                </p>
              </section>
            </div>

            {/* Classes Section */}
            <div className="flex flex-col m-4">
              <section className="border border-gray-400 rounded-lg p-4">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Allocated Classes</h1>
                </div>
                <div className="space-y-4 mt-2">
                  {teacherData.classes && teacherData.classes.length > 0 ? (
                    teacherData.classes.map((classItem: any, index: number) => (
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

              {/* Additional Information */}
              <section className="border border-gray-400 rounded-lg p-4 mt-4">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Additional Information</h1>
                </div>
                <div className="space-y-2 mt-2">
                  <p className="text-sm">
                    <span className="font-bold">Employee ID:</span> {teacherId}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}