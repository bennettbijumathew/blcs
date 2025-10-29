'use client'
import AdminSidebar from "@/components/admin/sidebar";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Attendees {
  firstName: string;
  lastName: string;
  role: "Teacher" | "Caregiver" | "Staff - Other";
}

interface Event {
  eventId: string;
  name: string;
  location: string;
  desc: string;
  date: string;
  time: string;
}

interface EventEditClientProps {
  eventData: Event | null;
  attendeesData: Attendees[];
  isEditMode: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function EventEditClient({ eventData, attendeesData, isEditMode }: EventEditClientProps) {
    const [eventId, setEventId] = useState(eventData?.eventId.replace('Event#', '') || "");
    const [eventName, setEventName] = useState(eventData?.name || "");
    const [eventLocation, setEventLocation] = useState(eventData?.location || "");
    const [eventDesc, setEventDesc] = useState(eventData?.desc || "");
    const [eventDate, setEventDate] = useState<Date | null>(
      eventData?.date ? new Date(eventData.date) : null
    );
    const [eventTime, setEventTime] = useState<Date | null>(
      eventData?.time ? new Date(eventData.time) : null
    );
    const [showAddAttendee, setShowAddAttendee] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const router = useRouter();
    const pageLink = "/admin/events";

    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setSuccess("");

      // Validation
      if (!eventId || !eventName || !eventLocation || !eventDate) {
        setError("Please fill in all required fields");
        return;
      }

      try {
        setLoading(true);

        const formData = new FormData(e.target as HTMLFormElement);
        const viewers = [];
        if (formData.get('viewerGuardian')) viewers.push('Guardian');
        if (formData.get('viewerTeacher')) viewers.push('Teacher');
        
        // Validate that at least one viewer type is selected
        if (viewers.length === 0) {
          setError("Please select at least one viewer type (Guardian or Teacher)");
          return;
        }
        
        console.log("Form data - Guardian:", formData.get('viewerGuardian'));
        console.log("Form data - Teacher:", formData.get('viewerTeacher'));
        console.log("Viewers array:", viewers);

        const eventDataToSend = {
          eventId,
          eventName,
          eventLocation,
          eventDesc,
          eventDate: eventDate?.toISOString() || new Date().toISOString(),
          eventTime: eventTime?.toISOString() || eventDate?.toISOString() || new Date().toISOString(),
          viewers,
          attendees
        };

        console.log("Sending event data:", eventDataToSend);

        const url = isEditMode 
          ? `${API_BASE_URL}/admin/events/${eventId}`
          : `${API_BASE_URL}/admin/events`;
        
        const method = isEditMode ? "PUT" : "POST";

        const response = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(eventDataToSend),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error("API Error Response:", errorData);
          console.error("Response Status:", response.status);
          throw new Error(errorData.message || "Failed to save event");
        }

        setSuccess(isEditMode ? "Event updated successfully!" : "Event created successfully!");
        
        // Redirect after 2 seconds
        setTimeout(() => {
          router.push(pageLink);
        }, 2000);

      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error saving event:", err);
      } finally {
        setLoading(false);
      }
    };

    const handleDelete = async () => {
      if (!eventId) return;
      
      if (!confirm("Are you sure you want to delete this event?")) {
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/admin/events/${eventId}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Failed to delete event");
        }

        setSuccess("Event deleted successfully!");
        setTimeout(() => {
          router.push(pageLink);
        }, 1500);

      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error deleting event:", err);
      } finally {
        setLoading(false);
      }
    };

    const [attendees, setAttendees] = useState<Attendees[]>(attendeesData);

    const [newAttendee, setNewAttendee] = useState<Attendees>({
      firstName: "",
      lastName: "",
      role: "Staff - Other",
    });

    const Add = () => {
      if (!newAttendee.firstName || !newAttendee.lastName) {
        alert("Please fill in attendee name");
        return;
      }
      setAttendees([...attendees, newAttendee]);
      setNewAttendee({firstName: "", lastName: "", role: "Staff - Other"});
      setShowAddAttendee(false);
    };

    const Edit = (i: number, field: keyof Attendees, value: string) => {
      const Updated = [...attendees];
      Updated[i] = {...Updated[i], [field]: value};
      setAttendees(Updated);
    };

    const Remove = (index: number) => {
      setAttendees(attendees.filter((_, i) => i !== index));
    };

    const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Welcome, John</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-red-500 text-white px-6 py-6">
          <h2 className="text-3xl font-bold">
            {isEditMode ? "Edit Event" : "Create New Event"}
          </h2>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event ID *
                </label>
                <input
                    type="text"
                    value={eventId}
                    onChange={(e) => setEventId(e.target.value)}
                    placeholder="Enter Event ID"
                    disabled={isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Name *
                </label>
                <input
                    type="text"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="Enter Event Name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Location *
                </label>
                <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Enter Event Location"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Description
                </label>
                <textarea
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    placeholder="Enter Event Description"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                />
            </div>

            <div className="relative max-w-sm">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date *
                </label>
                <div className="absolute inset-y-11 left-0 flex items-center pl-3.5 pointer-events-none z-10">
                    <svg className="w-4 h-4 text-black dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
                    </svg>
                </div>
                <DatePicker
                id="default-datepicker" 
                selected={eventDate}
                onChange={(date) => setEventDate(date)}
                className="bg-gray-50 border border-gray-300 bg-gray-100 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 placeholder-gray-500" 
                placeholderText="Select Date"
                required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Time *
                </label>
                <input
                  type="time"
                  value={eventTime ? eventTime.toTimeString().slice(0, 5) : ''}
                  onChange={(e) => {
                    if (e.target.value && eventDate) {
                      const [hours, minutes] = e.target.value.split(':');
                      const newTime = new Date(eventDate);
                      newTime.setHours(parseInt(hours), parseInt(minutes));
                      setEventTime(newTime);
                    }
                  }}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  View Permissions *
                </label>
                <div className="flex gap-4 mb-1">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="viewerGuardian"
                      className="mr-2"
                    />
                    Guardian
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="viewerTeacher"
                      className="mr-2"
                    />
                    Teacher
                  </label>
                </div>
                <p className="text-xs text-gray-500">Select at least one viewer type. You can select both.</p>
              </div>
            </div>

            <div className="p-4 border border-gray-300 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg mb-4 text-gray-700">Attendees</h2>
                  <button
                  type="button"
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-8 py-2 rounded cursor-pointer text-white ${isEditing ? "bg-green-600" : "bg-red-600"}`}
                >
                  {isEditing ? "Save Table" : "Edit Table"}
                </button>
              </div>
              {/* Add New Attendee */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-gray-700 text-lg font-medium cursor-pointer flex items-center gap-1"
                onClick={() => setShowAddAttendee(!showAddAttendee)}
                >+ Add Attendee
                <svg
                    className={`w-4 h-4 transform transition-transform duration-200 ${showAddAttendee ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                </h2>
              </div>
              {showAddAttendee && (
                <div className="flex gap-2 mb-4">
                    <input
                    type="text"
                    placeholder="First Name"
                    className="border-gray-300 border rounded p-2"
                    value={newAttendee.firstName}
                    onChange={(e) => setNewAttendee({ ...newAttendee, firstName: e.target.value })}
                    />
                    <input
                    type="text"
                    placeholder="Last Name"
                    className="border-gray-300 border rounded p-2"
                    value={newAttendee.lastName}
                    onChange={(e) => setNewAttendee({ ...newAttendee, lastName: e.target.value })}
                    />
                    <select
                    className="border-gray-300 border rounded p-2"
                    value={newAttendee.role}
                    onChange={(e) => setNewAttendee({ ...newAttendee, role: e.target.value as Attendees["role"] })}
                    >
                    <option>Teacher</option>
                    <option>Caregiver</option>
                    <option>Staff - Other</option>
                    </select>
                    <button
                    type="button"
                    onClick={Add}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                    Add
                    </button>
                </div>
              )}
            
              {/* Table */}
              <div className="border border-gray-300 rounded-lg shadow overflow-hidden">
                <table className="w-full border-collapse table-fixed">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="w-1/4 p-2 text-left">First Name</th>
                      <th className="w-1/4 p-2 text-left">Last Name</th>
                      <th className="w-1/4 p-2 text-left">Role</th>
                      <th className="w-1/4 p-2 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendees.map((attendee, index) => (
                      <tr key={index} className="">
                        <td className="p-2">
                          {isEditing ? (
                            <input
                              type="text"
                              value={attendee.firstName}
                              onChange={(e) => Edit(index, "firstName", e.target.value)}
                              className="w-full p-2 bg-transparent border-none outline-none"
                            />
                            ): attendee.firstName}
                        </td>
                        <td className="p-2">
                          {isEditing ? (
                            <input
                              type="text"
                              value={attendee.lastName}
                              onChange={(e) => Edit(index, "lastName", e.target.value)}
                              className="w-full p-2 bg-transparent border-none outline-none"
                            />
                          ): attendee.lastName}
                        </td>
                        <td className="p-2">
                          {isEditing ? (
                            <select
                              value={attendee.role}
                              onChange={(e) => Edit(index, "role", e.target.value)}
                              className="w-full p-2 bg-transparent border-none outline-none"
                            >
                              <option>Teacher</option>
                              <option>Caregiver</option>
                              <option>Staff - Other</option>
                            </select>
                          ): attendee.role}
                        </td>
                        <td className="p-2 text-center w-28 rounded-tr-lg">
                          <button
                            type="button"
                            onClick={() => Remove(index)}
                            className="bg-red-600 cursor-pointer text-white px-3 py-1 rounded hover:bg-red-700"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {attendees.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-gray-500">
                          No attendees found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-between items-center gap-4 mt-6">
              <div>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading}
                    className="bg-red-600 hover:bg-red-700 text-white cursor-pointer px-6 py-2 rounded-lg transition disabled:opacity-50"
                  >
                    Delete Event
                  </button>
                )}
              </div>
              
              <div className="flex gap-4">
                <Link href={pageLink}>
                    <button
                        type="button"
                        className="bg-white text-black border border-gray-300 cursor-pointer px-6 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        Cancel
                    </button>
                </Link>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-green-700 hover:bg-green-800 text-white cursor-pointer px-6 py-2 rounded-lg transition disabled:opacity-50"
                >
                    {loading ? "Saving..." : (isEditMode ? "Update Event" : "Create Event")}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}