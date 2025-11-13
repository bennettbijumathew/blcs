"use client";
import AdminSidebar from "@/components/admin/sidebar";
import Link from "next/link";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import Class from "@/interfaces/class";

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export default function TimetableCreate() {
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [classList, setClassList] = useState<Class[]>([])
  const [selectedClass, setSelectedClass] = useState<Class>()

  useEffect(() => {
      const getClasses = async () => {
          // Grabs a list of classes from Moodle
          const response = await fetch(`${apiLink}/admin/timetable/getClassList`, {cache: "force-cache"})
          const data = await response.json()
          const classList: Class[] = []

          // Filters the code to only use the things required
          for (let i = 0; i < data.length; i++) {      
              classList.push({
                  id: data[i].id, 
                  shortname: data[i].shortname, 
                  fullname: data[i].fullname, 
                  courseimage: data[i].courseimage, 
              })
          }

          // Sets an error state for no classes in Moodle
          if (classList.length <= 0) {
              setError("Could not find any classes from Moodle")
              setLoading(false)
              return
          } 

          // Stops the loading state and sets the class list as the list from Moodle
          setClassList(classList)
          setSelectedClass(classList[0])
          setLoading(false)
      }

      getClasses()
  }, [])
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    try {
      console.log(selectedClass)
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/admin/timetable`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Error: ${response.status}`);
      }

      setSuccess("Timetable created successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create timetable");
    } finally {
      setLoading(false);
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
              Create New Timetable
            </h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">Admin User</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Create Form */}
        <div className="p-6">
          {/* Error/Success Messages */}
          {error && (
            <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
              {success}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
            <div className="bg-white rounded-lg border border-gray-300 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Timetable Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Class ID + Name*/}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class ID *
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    name="classId"
                    onChange={(e) => {
                      const selected = classList.find((c) => c.id.toString() === e.target.value)
                      setSelectedClass(selected)
                    }}

                  >
                    { classList.map((item, index) => <option key={index} value={item.id.toString()}> {item.id} - {item.fullname} </option>) }
                  </select>
                </div>

                <input
                  type="hidden"
                  name="className"
                  value={selectedClass?.fullname ?? ""}
                />


                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    name="date"
                    type="date"
                    required
                    min={dayjs().format("YYYY-MM-DD")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Start Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time *
                  </label>
                  <input
                    name="startTime"
                    type="time"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* End Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time *
                  </label>
                  <input
                    name="endTime"
                    type="time"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Recurring */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recurring *
                  </label>
                  <select
                    name="recurring"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select option</option>
                    <option value="One-time">One-time</option>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                {loading ? "Creating..." : "Create Timetable"}
              </button>
              <Link
                href="/admin/timetable"
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}