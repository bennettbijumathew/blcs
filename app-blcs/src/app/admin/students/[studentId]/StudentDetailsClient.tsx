"use client";

import { useState, useMemo } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";
import { CheckIcon,} from "@heroicons/react/24/outline";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface GuardianDetails {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
}

interface Guardian {
  guardianId: string;
  guardianDetails?: GuardianDetails;
}

interface Condition {
  conditions?: string;
  planOfAction?: string;
}

interface Incident {
  incidentType?: string;
  incidentDate?: number;
  incidentMessage?: string;
  reporter?: string;
}

interface StudentDetails {
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
}

interface StudentData {
  details: StudentDetails;
  conditions: Condition[];
  incidents: Incident[];
  guardians: Guardian[];
}

interface GuardianOption {
  id: string;
  name: string;
}

interface Props {
  studentData: StudentData | null;
  studentId: string;
  apiBase: string;
  guardiansOptions: GuardianOption[];
}

export default function StudentDetailsClient({
  studentData,
  studentId,
  apiBase,
  guardiansOptions,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [details, setDetails] = useState<StudentDetails>(
    studentData?.details || {}
  );
  const [guardians, setGuardians] = useState<Guardian[]>(
    studentData?.guardians || []
  );
  const [selectedGuardian, setSelectedGuardian] = useState<string>("");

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

  //  API actions 
  const saveDetails = async () => {
    await fetch(`${apiBase}/admin/student/${studentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
  };



  const removeGuardian = async (guardianId: string) => {
    const cleanId = guardianId.replace("Guardian::", "");
    const res = await fetch(
      `${apiBase}/admin/student/${studentId}/guardian/${cleanId}`,
      { method: "DELETE" }
    );
    if (res.ok)
      setGuardians((prev) =>
        prev.filter((g) => g.guardianId !== guardianId)
      );
  };

  //  Helpers 
  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "N/A";
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  const calculateAge = (birthDate?: number) => {
    if (!birthDate) return "N/A";
    const today = new Date();
    const birth = new Date(birthDate * 1000);
    return today.getFullYear() - birth.getFullYear();
  };

  //  Behavior data 
  const detentions =
    studentData.incidents.filter(
      (i) => i.incidentType?.toLowerCase() === "detention"
    ).length || 0;
  const suspensions =
    studentData.incidents.filter(
      (i) => i.incidentType?.toLowerCase() === "suspension"
    ).length || 0;
  const incidents =
    studentData.incidents.filter(
      (i) =>
        i.incidentType?.toLowerCase() !== "detention" &&
        i.incidentType?.toLowerCase() !== "suspension"
    ).length || 0;

  const totalBehaviorIssues = detentions + suspensions + incidents;

  const behaviorData = useMemo(
    () => [
      { name: "Detentions", value: detentions, color: "#f59e0b" },
      { name: "Incidents", value: incidents, color: "#ef4444" },
      { name: "Suspensions", value: suspensions, color: "#dc2626" },
    ],
    [detentions, incidents, suspensions]
  );

  const primaryGuardian = guardians[0]?.guardianDetails;

  //  UI 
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

        {/* Banner */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Student Details</h2>
        </div>

        {/* Edit controls */}
        <div className="p-1">
          <div className="flex flex-1 flex-col m-4 gap-3">
            <div>
              <button
                onClick={async () => {
                  if (isEditing) await saveDetails();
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
            </div>
          </div>
        </div>

        {/* Student info */}
        <div className="p-1">
          <div className="flex flex-col m-4 gap-2">
            <section className="flex items-center border border-gray-400 rounded-lg p-4 gap-4">
              <Image
                src={"/"}
                alt="Portrait"
                width={100}
                height={100}
                className="rounded-full object-cover mr-10 bg-gray-200"
              />
              <div className="flex flex-col space-y-2">
                {isEditing ? (
                  <>
                    <label className="text-sm">
                      <span className="font-bold mr-2">First Name:</span>
                      <input
                        type="text"
                        value={details.firstName || ""}
                        onChange={(e) =>
                          setDetails({ ...details, firstName: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Last Name:</span>
                      <input
                        type="text"
                        value={details.lastName || ""}
                        onChange={(e) =>
                          setDetails({ ...details, lastName: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Gender:</span>
                      <input
                        type="text"
                        value={details.gender || ""}
                        onChange={(e) =>
                          setDetails({ ...details, gender: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    </label>
                    <label className="text-sm">
                      <span className="font-bold mr-2">Birth Date (Unix):</span>
                      <input
                        type="number"
                        value={details.birthDate || ""}
                        onChange={(e) =>
                          setDetails({
                            ...details,
                            birthDate: Number(e.target.value),
                          })
                        }
                        className="border p-1 rounded"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <h1 className="text-sm">
                      <span className="font-bold">Student Name: </span>
                      {details.firstName} {details.lastName}
                    </h1>
                    <h1 className="text-sm">
                      <span className="font-bold">Student ID: </span>
                      {studentId}
                    </h1>
                    <h1 className="text-sm">
                      <span className="font-bold">Gender: </span>
                      {details.gender || "N/A"}
                    </h1>
                    <h1 className="text-sm">
                      <span className="font-bold">Age: </span>
                      {calculateAge(details.birthDate)}
                    </h1>
                  </>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="p-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: medical + behavior */}
            <div className="flex flex-col m-4 gap-5">
              {/* Guardian info */}
              <section className="flex flex-col border border-gray-400 rounded-lg p-3">
                <div className="p-1 border-b border-gray-400">
                  <h1 className="font-bold text-xl">Primary Guardian</h1>
                </div>
                <p className="text-sm mt-2">
                  Name:{" "}
                  {primaryGuardian
                    ? `${primaryGuardian.firstName} ${primaryGuardian.lastName}`
                    : "N/A"}
                </p>
                <p className="text-sm">
                  Phone: {primaryGuardian?.phoneNumber || "N/A"}
                </p>
                <p className="text-sm">
                  Email: {primaryGuardian?.email || "N/A"}
                </p>
              </section>

              {/* Medical info */}
              <section className="border border-gray-400 rounded-lg p-3">
                <h1 className="font-bold text-xl border-b border-gray-400 pb-1">
                  Medical Information
                </h1>
                <p className="text-sm mt-2">
                  Date of Birth: {formatDate(details.birthDate)}
                </p>
                <div className="text-sm mt-2">
                  <span className="font-bold">Conditions & Allergies:</span>
                  {studentData.conditions.length > 0 ? (
                    <ul className="ml-4 mt-1">
                      {studentData.conditions.map((c, idx) => (
                        <li key={idx}>
                          • {c.conditions}{" "}
                          {c.planOfAction && (
                            <span className="text-gray-600">
                              - {c.planOfAction}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="ml-4 mt-1">None recorded</p>
                  )}
                </div>
              </section>

              {/* Behavior summary */}
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-400">
                <h4 className="font-bold text-xl mb-4">Behavior Summary</h4>
                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div className="bg-orange-100 p-3 rounded">
                    <div className="text-xl font-bold text-orange-800">
                      {detentions}
                    </div>
                    <div className="text-xs text-orange-600">Detentions</div>
                  </div>
                  <div className="bg-red-100 p-3 rounded">
                    <div className="text-xl font-bold text-red-800">
                      {incidents}
                    </div>
                    <div className="text-xs text-red-600">Incidents</div>
                  </div>
                  <div className="bg-red-200 p-3 rounded">
                    <div className="text-xl font-bold text-red-900">
                      {suspensions}
                    </div>
                    <div className="text-xs text-red-700">Suspensions</div>
                  </div>
                </div>

                {totalBehaviorIssues > 0 ? (
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={behaviorData.filter((d) => d.value > 0)}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={60}
                          dataKey="value"
                        >
                          {behaviorData.map((d, i) => (
                            <Cell key={i} fill={d.color} />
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
                      No Behavior Issues
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: incidents */}
            <div className="flex flex-col m-4 gap-5">
              <section className="border border-gray-400 rounded-lg p-4">
                <h1 className="font-bold text-xl border-b border-gray-400 pb-1">
                  Incident History
                </h1>
                <div className="space-y-4 mt-2">
                  {studentData.incidents.length > 0 ? (
                    studentData.incidents.map((incident, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm">
                          <span className="font-bold">Date:</span>{" "}
                          {formatDate(incident.incidentDate)}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Type:</span>{" "}
                          {incident.incidentType}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Description:</span>{" "}
                          {incident.incidentMessage}
                        </p>
                        <p className="text-sm">
                          <span className="font-bold">Reporter:</span>{" "}
                          {incident.reporter}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 p-3">
                      No incidents recorded
                    </p>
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
