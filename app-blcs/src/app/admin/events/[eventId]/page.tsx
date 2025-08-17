'use client'
import AdminSidebar from "@/components/admin/sidebar";
import Link from "next/link";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


interface Attendees {
  firstName: string;
  lastName: string;
  allergies: string;
  paymentStatus: "Paid" | "Unpaid" | "Pending";

};

export default function AdminCreateEvent() {
    const [eventId, setEventId] = useState("");
    const [eventName, setEventName] = useState("");
    const [eventLocation, setEventLocation] = useState("");
    const [eventDesc, setEventDesc] = useState("");
    const [eventCost, setEventCost] = useState("");
    const [eventDate, setEventDate] = useState<Date | null>(null);
    const [eventTime, setEventTime] = useState<Date | null>(null);
    const [showAddAttendee, setShowAddAttendee] = useState(false);
    const pageLink = "/admin/events"

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
        // Logic to send data, whether to database or backend
    };

    const [attendees, setAttendees] = useState<Attendees[]>([
      {firstName: "John", lastName: "Appleseed", allergies: "Peanuts", paymentStatus: "Paid"},
      {firstName: "Luke", lastName: "Skywalker", allergies: "Soy", paymentStatus: "Unpaid"},

    ]);

    const [newAttendee, setNewAttendee] = useState<Attendees>({
      firstName: "",
      lastName: "",
      allergies: "",
      paymentStatus: "Pending"
    });

    const Add = () => {
      setAttendees([...attendees, newAttendee]);
      setNewAttendee({firstName: "", lastName: "", allergies: "", paymentStatus: "Pending"});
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
          <h2 className="text-3xl font-bold">Create New Event</h2>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">

          <form onSubmit={submit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Name
                </label>
                <input
                    type="text"
                    value={eventId}
                    onChange={(e) => setEventId(e.target.value)}
                    placeholder="Enter Event ID"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Name
                </label>
                <input
                    type="text"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="Enter Event Name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Location
                </label>
                <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Enter Event Location"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Description
                </label>
                <input
                    type="text"
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    placeholder="Enter Event Description"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Cost
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    $
                  </span>
                  <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={eventCost}
                      onChange={(e) => setEventCost(e.target.value)}
                      placeholder="Enter event cost"
                      className="w-full border border-gray-300 rounded-lg px-3 pl-6 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
            </div>

            <div className="relative max-w-sm">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date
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
                />
            </div>

            <div className="relative max-w-sm">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Start Time
                </label>
                <div className="absolute inset-y-11 left-0 flex items-center pl-3.5 pointer-events-none z-10">
                    <svg className="w-4 h-4 text-black dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
                    </svg>
                </div>
                <DatePicker
                id="default-datepicker" 
                selected={eventTime}
                onChange={(time) => setEventTime(time)}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                dateFormat="h:mm aa"
                className="bg-gray-50 border border-gray-300 bg-gray-100 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 placeholder-gray-500" 
                placeholderText="Select Time"
                />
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
                    <input
                    type="text"
                    placeholder="Allergies"
                    className="border-gray-300 border rounded p-2"
                    value={newAttendee.allergies}
                    onChange={(e) => setNewAttendee({ ...newAttendee, allergies: e.target.value })}
                    />
                    <select
                    className="border-gray-300 border rounded p-2"
                    value={newAttendee.paymentStatus}
                    onChange={(e) => setNewAttendee({ ...newAttendee, paymentStatus: e.target.value as Attendees["paymentStatus"] })}
                    >
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Unpaid</option>
                    </select>
                    <button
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
                      <th className="w-1/4 p-2 text-left">Allergies</th>
                      <th className="w-1/4 p-2 text-left">Payment Status</th>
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
                            <input
                              type="text"
                              value={attendee.allergies}
                              onChange={(e) => Edit(index, "allergies", e.target.value)}
                              className="w-full p-2 bg-transparent border-none outline-none"
                            />
                          ): attendee.allergies}
                        </td>
                        <td className="p-2">
                          {isEditing ? (
                            <select
                              value={attendee.paymentStatus}
                              onChange={(e) => Edit(index, "paymentStatus", e.target.value)}
                              className="w-full p-2 bg-transparent border-none outline-none"
                            >
                              <option>Paid</option>
                              <option>Pending</option>
                              <option>Unpaid</option>
                            </select>
                          ): attendee.paymentStatus}
                        </td>
                        <td className="p-2 text-center w-28 rounded-tr-lg">
                          <button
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
            <div className="flex justify-end gap-4 mt-6">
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
                    className="bg-green-700 hover:bg-green-800 text-white cursor-pointer px-6 py-2 rounded-lg transition"
                    
                >
                    Submit
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
