"use client";

import { useMemo, useState } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";
import { CheckIcon, XMarkIcon, PlusIcon } from "@heroicons/react/24/outline";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// types
interface Condition {
  conditions: string;
  planOfAction?: string;
}
interface Incident {
  incidentType?: string;
}
interface StudentDetails {
  id: string;         // "Student::123"
  name: string;       // "First Last"
  incidents?: Incident[];
  conditions?: Condition[];
}
interface GuardianInfo {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
}
interface GuardianData {
  details?: GuardianInfo;
  studentsWithDetails?: StudentDetails[];
}
interface GuardianDetailsClientProps {
  guardianData: GuardianData;
  guardianId: string;
  studentsOptions: Array<{ id: string; name: string }>;
  apiBase: string; // "http://localhost:3000"
}

export default function GuardianDetailsClient({
  guardianData,
  guardianId,
  studentsOptions,
  apiBase,
}: GuardianDetailsClientProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [details, setDetails] = useState<GuardianInfo>(guardianData.details || {});
  const [students, setStudents] = useState<StudentDetails[]>(
    guardianData.studentsWithDetails || []
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");

  if (!guardianData) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Guardian not found</p>
        </div>
      </div>
    );
  }

  // ====== API helpers ======
  const saveDetails = async () => {
    await fetch(`${apiBase}/admin/guardian/${guardianId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
  };

  const addStudent = async () => {
    if (!selectedStudentId) return;

    // POST link
    const res = await fetch(`${apiBase}/admin/guardian/${guardianId}/student`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: selectedStudentId }),
    });

    if (!res.ok) return;

    // fetch the student's details to show name/metrics
    const cleanId = selectedStudentId.replace("Student::", "");
    const sRes = await fetch(`${apiBase}/admin/student/${cleanId}`, { cache: "no-store" });
    if (sRes.ok) {
      const sData = await sRes.json();
      const full: StudentDetails = {
        id: selectedStudentId.startsWith("Student::")
          ? selectedStudentId
          : `Student::${selectedStudentId}`,
        name: `${sData.details?.firstName || ""} ${sData.details?.lastName || ""}`.trim() || selectedStudentId,
        conditions: sData.conditions || [],
        incidents: sData.incidents || [],
      };
      setStudents((prev) => {
        // dedupe
        if (prev.find((p) => p.id === full.id)) return prev;
        return [...prev, full];
      });
      setSelectedStudentId("");
    }
  };

  const removeStudent = async (studentId: string) => {
    const cleanId = studentId.replace("Student::", "");
    const res = await fetch(`${apiBase}/admin/guardian/${guardianId}/student/${cleanId}`, {
      method: "DELETE",
    });
    if (!res.ok) return;
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  // ====== Behavior aggregation (unchanged logic) ======
  let totalDetentions = 0;
  let totalSuspensions = 0;
  let totalIncidents = 0;

  students?.forEach((student: StudentDetails) => {
    if (student.incidents && student.incidents.length > 0) {
      student.incidents.forEach((incident: Incident) => {
        const type = incident.incidentType?.toLowerCase();
        if (type === "detention") totalDetentions++;
        else if (type === "suspension") totalSuspensions++;
        else totalIncidents++;
      });
    }
  });

  const totalBehaviorIssues = totalDetentions + totalIncidents + totalSuspensions;

  const behaviorData = useMemo(
    () => [
      { name: "Detentions", value: totalDetentions, color: "#f59e0b" },
      { name: "Incidents", value: totalIncidents, color: "#ef4444" },
      { name: "Suspensions", value: totalSuspensions, color: "#dc2626" },
    ],
    [totalDetentions, totalIncidents, totalSuspensions]
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">
              Welcome, Admin
            </h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">Admin User</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Guardian Details</h2>
        </div>

        {/* Edit Controls */}
        <div className="p-1">
          <div className="flex flex-1 flex-col m-1 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
            <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
              <div className="space-x-4">
                <button
                  onClick={async () => {
                    if (isEditing) {
                      await saveDetails();
                    }
                    setIsEditing(!isEditing);
                  }}
                  className={`px-4 py-2 rounded cursor-pointer ${
                    isEditing
                      ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  {isEditing ? "Save" : "Edit"}
                </button>

                {/* Keep your "Remove" button placeholder if needed */}
                {/* <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer">
                  Remove
                </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Guardian Info */}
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
              <div className="flex flex-col space-y-2">
                {/* Editable fields toggle */}
                {isEditing ? (
                  <>
                    <label className="text-sm">
                      <span className="font-bold mr-2">First Name:</span>
                      <input
                        type="text"
                        value={details.firstName || ""}
                        onChange={(e) =>
                          setDetails((d) => ({ ...d, firstName: e.target.value }))
                        }
                        className="border p-1 rounded"
                        placeholder="First Name"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Last Name:</span>
                      <input
                        type="text"
                        value={details.lastName || ""}
                        onChange={(e) =>
                          setDetails((d) => ({ ...d, lastName: e.target.value }))
                        }
                        className="border p-1 rounded"
                        placeholder="Last Name"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Phone Number:</span>
                      <input
                        type="text"
                        value={details.phoneNumber || ""}
                        onChange={(e) =>
                          setDetails((d) => ({ ...d, phoneNumber: e.target.value }))
                        }
                        className="border p-1 rounded"
                        placeholder="Phone Number"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Email:</span>
                      <input
                        type="email"
                        value={details.email || ""}
                        onChange={(e) =>
                          setDetails((d) => ({ ...d, email: e.target.value }))
                        }
                        className="border p-1 rounded"
                        placeholder="Email"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <h1 className="text-sm">
                      <span className="font-bold">Guardian Name: </span>
                      {details.firstName} {details.lastName}
                    </h1>
                    <h1 className="text-sm">
                      <span className="font-bold">Guardian ID: </span>
                      {guardianId}
                    </h1>
                  </>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Children + Behaviour Summary */}
        <div className="p-1">
          <div className="gap-4">
            <div className="flex flex-col m-4 gap-5">
              {/* Children Section */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Children</h1>
                </div>

                {/* Existing children list */}
                <div className="space-y-2 mt-2">
                  {students && students.length > 0 ? (
                    students.map((student, index) => (
                      <div key={student.id} className="p-2 flex items-center justify-between">
                        <div>
                          <p className="text-sm">
                            <span className="font-bold">Full Name:</span> {student.name}
                          </p>
                          <div className="text-sm flex items-center gap-2">
                            <span className="font-bold">Enrolled Classes:</span>
                            <span className="text-gray-600">
                              Not available in database
                            </span>
                          </div>
                          <p className="text-sm">
                            <span className="font-bold">Additional Information:</span>{" "}
                            {(() => {
                              const conditions = student.conditions ?? [];
                              return conditions.length > 0
                                ? conditions.map((condition, idx) => (
                                    <span key={idx}>
                                      {condition.conditions}
                                      {condition.planOfAction && ` - ${condition.planOfAction}`}
                                      {idx < conditions.length - 1 && ", "}
                                    </span>
                                  ))
                                : "No medical conditions";
                            })()}
                          </p>
                        </div>

                        {/* Remove button in edit mode */}
                        {isEditing && (
                          <button
                            onClick={() => removeStudent(student.id)}
                            className="inline-flex items-center gap-1 text-red-700 hover:text-red-800 border border-red-300 hover:border-red-400 rounded px-2 py-1"
                            title="Remove child"
                          >
                            <XMarkIcon className="w-4 h-4" />
                            Remove
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 p-3">No children assigned</p>
                  )}
                </div>

                {/* Add child dropdown (edit mode) */}
                {isEditing && (
                  <div className="mt-3 flex items-center gap-2">
                    <select
                      className="border p-2 rounded min-w-[260px]"
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                    >
                      <option value="">Select a student to add…</option>
                      {studentsOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name} ({opt.id})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={addStudent}
                      className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded"
                    >
                      <PlusIcon className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                )}
              </section>

              {/* Behaviour Summary (unchanged visuals) */}
              <div className="space-y-6">
                <div className="bg-gray-100 p-4 rounded-lg border border-gray-400">
                  <h4 className="font-semibold mb-4 text-black font-bold text-xl">
                    Children Behaviour Summary
                  </h4>

                  <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                    <div className="bg-orange-100 p-3 rounded">
                      <div className="text-xl font-bold text-orange-800">{totalDetentions}</div>
                      <div className="text-xs text-orange-600">Detentions</div>
                    </div>
                    <div className="bg-red-100 p-3 rounded">
                      <div className="text-xl font-bold text-red-800">{totalIncidents}</div>
                      <div className="text-xs text-red-600">Incidents</div>
                    </div>
                    <div className="bg-red-200 p-3 rounded">
                      <div className="text-xl font-bold text-red-900">{totalSuspensions}</div>
                      <div className="text-xs text-red-700">Suspensions</div>
                    </div>
                  </div>

                  {totalBehaviorIssues > 0 ? (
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
                  ) : (
                    <div className="text-center py-4">
                      <CheckIcon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <p className="text-sm text-green-600 font-medium">
                        No Behaviour Issues
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Contact Information & Addressing</h1>
                </div>
                <p className="text-sm p-1 mt-2">Address: Not available</p>
                <p className="text-sm p-1">
                  Phone Number: {details.phoneNumber || "N/A"}
                </p>
                <p className="text-sm p-1">Email: {details.email || "N/A"}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
