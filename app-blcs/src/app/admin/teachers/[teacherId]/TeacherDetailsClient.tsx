"use client";

import { useEffect, useState } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import Image from "next/image";

interface TeacherDetails {
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

interface TeacherClass {
  id?: string;
  title?: string;
  teacherId?: string;
}

interface TeacherDetailsClientProps {
  teacherData: {
    id: string;
    details: TeacherDetails;
    classes: TeacherClass[];
    other: unknown[];
  } | null;
  teacherId: string;
}

export default function TeacherDetailsClient({
  teacherData,
  teacherId,
}: TeacherDetailsClientProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [details, setDetails] = useState<TeacherDetails>(
    teacherData?.details || {}
  );
  const [classes, setClasses] = useState<TeacherClass[]>(
    teacherData?.classes || []
  );
  const [allClasses, setAllClasses] = useState<TeacherClass[]>([]);
  const [selectedClass, setSelectedClass] = useState("");

  const apiLink = "http://localhost:3000";

  // Fetch all available classes for dropdown
  const fetchClasses = async () => {
    try {
      const res = await fetch(`${apiLink}/admin/teacher/${teacherId}/classes`);
      if (!res.ok) throw new Error("Failed to fetch classes");
      const data = await res.json();
      setAllClasses(data);
    } catch (error) {
      console.error("Error fetching class list:", error);
    }
  };

  // Refresh teacher data (so classes update live)
  const refreshTeacher = async () => {
    try {
      const res = await fetch(`${apiLink}/admin/teacher/${teacherId}`);
      if (!res.ok) return;
      const data = await res.json();
      setClasses(data.classes || []);
    } catch (err) {
      console.error("Error refreshing teacher:", err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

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

  // --- Update teacher details ---
  const handleSave = async () => {
    try {
      const res = await fetch(`${apiLink}/admin/teacher/${teacherId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });
      if (res.ok) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating teacher:", error);
    }
  };

  // --- Link class to teacher ---
  const handleAddClass = async () => {
    if (!selectedClass) return;
    try {
      const res = await fetch(`${apiLink}/admin/teacher/${teacherId}/class`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId: selectedClass }),
      });
      if (res.ok) {
        await refreshTeacher();
        await fetchClasses();
        setSelectedClass("");
      } else {
        alert("Failed to link class.");
      }
    } catch (error) {
      console.error("Error linking class:", error);
    }
  };

  // --- Unlink class ---
  const handleRemoveClass = async (classId: string) => {
    try {
      const res = await fetch(
        `${apiLink}/admin/teacher/${teacherId}/class/${classId}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        await refreshTeacher();
        await fetchClasses();
      } else {
        alert("Failed to remove class.");
      }
    } catch (error) {
      console.error("Error removing class:", error);
    }
  };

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

        {/* Banner */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">Teacher Details</h2>
        </div>

        {/* Controls */}
        <div className="p-4 flex gap-3">
          <button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className={`px-4 py-2 rounded cursor-pointer ${
              isEditing
                ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            {isEditing ? "Save" : "Edit"}
          </button>
        </div>

        {/* Editable Info */}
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
              <div className="flex flex-col gap-2">
                {[
                  ["First Name", "firstName"],
                  ["Last Name", "lastName"],
                  ["Gender", "gender"],
                  ["Email", "email"],
                  ["Phone Number", "phoneNumber"],
                ].map(([label, key]) => (
                  <div key={key}>
                    <span className="font-bold text-sm">{label}: </span>
                    {isEditing ? (
                      <input
                        type="text"
                        className="border rounded px-2 py-1 text-sm"
                        value={(details as any)[key] || ""}
                        onChange={(e) =>
                          setDetails({ ...details, [key]: e.target.value })
                        }
                      />
                    ) : (
                      <span className="text-sm">
                        {(details as any)[key] || "N/A"}
                      </span>
                    )}
                  </div>
                ))}
                <h1 className="text-sm">
                  <span className="font-bold">Teacher ID: </span>
                  {teacherId}
                </h1>
              </div>
            </section>
          </div>
        </div>

        {/* Linked Classes */}
        <div className="p-1">
          <div className="flex flex-col m-4">
            <section className="border border-gray-400 rounded-lg p-4">
              <div className="p-1 border-b border-gray-400 mb-3 flex justify-between items-center">
                <h1 className="font-bold text-xl">Allocated Classes</h1>
              </div>

              <div className="space-y-4 mt-2">
                {classes.length > 0 ? (
                  classes.map((classItem, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="text-sm">
                          <span className="font-bold">Title:</span>{" "}
                          {classItem.title || classItem.id || "N/A"}
                        </p>
                      </div>
                      {isEditing && (
                        <button
                          onClick={() => handleRemoveClass(classItem.id || "")}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 p-3">
                    No classes assigned
                  </p>
                )}

                {/* Dropdown */}
                {isEditing && (
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="border px-2 py-1 rounded text-sm"
                    >
                      <option value="">Select Class</option>
                      {allClasses.map((cls) => (
                        <option
                          key={cls.id}
                          value={cls.id}
                          disabled={!!cls.teacherId}
                        >
                          {cls.title || cls.id}
                          {cls.teacherId ? " (Assigned)" : ""}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleAddClass}
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
