"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";
import { CheckIcon } from "@heroicons/react/24/outline";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface StudentDetailsClientProps {
  studentData: any;
  studentId: string;
}

export default function StudentDetailsClient({ studentData, studentId }: StudentDetailsClientProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Format date from timestamp
  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "N/A";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString();
  };

  // Calculate age
  const calculateAge = (birthDate?: number) => {
    if (!birthDate) return "N/A";
    const today = new Date();
    const birth = new Date(birthDate * 1000);
    const age = today.getFullYear() - birth.getFullYear();
    return age;
  };

  if (!studentData) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Student not found</p>
        </div>
      </div>
    );
  }

  // Count behaviour issues
  const detentions = studentData.incidents.filter((i: any) => i.incidentType?.toLowerCase() === "detention").length || 0;
  const suspensions = studentData.incidents.filter((i: any) => i.incidentType?.toLowerCase() === "suspension").length || 0;
  const incidents = studentData.incidents.filter((i: any) => 
    i.incidentType?.toLowerCase() !== "detention" && 
    i.incidentType?.toLowerCase() !== "suspension"
  ).length || 0;

  const totalBehaviorIssues = detentions + incidents + suspensions;

  const behaviorData = [
    { name: "Detentions", value: detentions, color: "#f59e0b" },
    { name: "Incidents", value: incidents, color: "#ef4444" },
    { name: "Suspensions", value: suspensions, color: "#dc2626" },
  ];

  // Get primary guardian (first one)
  const primaryGuardian = studentData.guardians[0];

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
          <h2 className="text-3xl font-bold">Student Details</h2>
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
                  <span className="font-bold">Student Name: </span>
                  {studentData.details?.firstName} {studentData.details?.lastName}
                </h1>
                <h1 className="text-sm">
                  <span className="font-bold">Student ID: </span>
                  {studentId}
                </h1>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Age:</span>
                  <span className="text-sm">{calculateAge(studentData.details?.birthDate)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">Gender:</span>
                  <span className="text-sm">{studentData.details?.gender || "N/A"}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
        
        <div className="p-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="flex flex-col m-4 gap-5">
              {/* Emergency Contact Information */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <p className="font-bold text-xl">Emergency Contact Information</p>
                </div>
                <p className="text-sm p-1 mt-2">
                  Name: {primaryGuardian?.firstName} {primaryGuardian?.lastName}
                </p>
                <p className="text-sm p-1">
                  Relationship: Guardian
                </p>
                <p className="text-sm p-1">
                  Phone Number: {primaryGuardian?.phoneNumber || "N/A"}
                </p>
                <p className="text-sm p-1">
                  Email: {primaryGuardian?.email || "N/A"}
                </p>
              </section>

              {/* Medical Information */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Medical Information</h1>
                </div>
                <p className="text-sm p-1 mt-2">
                  Date of Birth: {formatDate(studentData.details?.birthDate)}
                </p>
                <div className="text-sm p-1">
                  <span className="font-bold">Conditions & Allergies:</span>
                  {studentData.conditions.length > 0 ? (
                    <ul className="ml-4 mt-1">
                      {studentData.conditions.map((condition: any, index: number) => (
                        <li key={index} className="mb-1">
                          • {condition.conditions || "N/A"}
                          {condition.planOfAction && (
                            <span className="text-gray-600"> - {condition.planOfAction}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="ml-4 mt-1">None recorded</p>
                  )}
                </div>
              </section>

              {/* Behavior Summary */}
              <div className="space-y-6">
                <div className="bg-gray-100 p-4 rounded-lg border border-gray-400">
                  <h4 className="font-semibold mb-4 text-black font-bold text-xl">Behavior Summary</h4>

                  <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                    <div className="bg-orange-100 p-3 rounded">
                      <div className="text-xl font-bold text-orange-800">{detentions}</div>
                      <div className="text-xs text-orange-600">Detentions</div>
                    </div>
                    <div className="bg-red-100 p-3 rounded">
                      <div className="text-xl font-bold text-red-800">{incidents}</div>
                      <div className="text-xs text-red-600">Incidents</div>
                    </div>
                    <div className="bg-red-200 p-3 rounded">
                      <div className="text-xl font-bold text-red-900">{suspensions}</div>
                      <div className="text-xs text-red-700">Suspensions</div>
                    </div>
                  </div>

                  {totalBehaviorIssues > 0 && (
                    <div className="h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={behaviorData.filter((item) => item.value > 0)}
                            cx="50%"
                            cy="50%"
                            innerRadius={30}
                            outerRadius={60}
                            dataKey="value"
                          >
                            {behaviorData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {totalBehaviorIssues === 0 && (
                    <div className="text-center py-4">
                      <CheckIcon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <p className="text-sm text-green-600 font-medium">No Behavior Issues</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Incidents Section */}
            <div className="flex flex-col m-4">
              <section className="border border-gray-400 rounded-lg p-4">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Incident History</h1>
                </div>
                <div className="space-y-4 mt-2">
                  {studentData.incidents.length > 0 ? (
                    studentData.incidents.map((incident: any, index: number) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm">
                          <span className="font-bold">Date:</span> {formatDate(incident.incidentDate)}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Type:</span> {incident.incidentType || "N/A"}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Description:</span> {incident.incidentMessage || "N/A"}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Reporter:</span> {incident.reporter || "N/A"}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 p-3">No incidents recorded</p>
                  )}
                </div>
              </section>

              {/* Guardians Section */}
              <section className="border border-gray-400 rounded-lg p-4 mt-4">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Guardians</h1>
                </div>
                <div className="space-y-3 mt-2">
                  {studentData.guardians.length > 0 ? (
                    studentData.guardians.map((guardian: any, index: number) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm">
                          <span className="font-bold">Name:</span> {guardian.firstName} {guardian.lastName}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Phone:</span> {guardian.phoneNumber || "N/A"}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Email:</span> {guardian.email || "N/A"}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 p-3">No guardians recorded</p>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}