"use client";
import { useState, useEffect } from "react";
import { PlusIcon, PencilIcon, TrashIcon, CalendarIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/teacher/page/header";
import dayjs from "dayjs";

interface ZoomSession {
  ID: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  zoomLink: string;
  recordingLink: string;
  recurring: string;
}

export default function ZoomSessionsClient() {
  const [activeTab, setActiveTab] = useState("sessions");
  const [sessions, setSessions] = useState<ZoomSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSession, setEditingSession] = useState<ZoomSession | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    zoomLink: "",
    recordingLink: "",
    recurring: "one-time"
  });

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/zoom`);
      if (response.ok) {
        const data = await response.json();
        setSessions(data);
      }
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const sessionData = {
        title: formData.title,
        description: formData.description,
        startDate: `${formData.startDate}T${formData.startTime}`,
        endDate: `${formData.endDate}T${formData.endTime}`,
        zoomLink: formData.zoomLink,
        recordingLink: formData.recordingLink,
        recurring: formData.recurring
      };

      const url = editingSession 
        ? `${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/zoom/${editingSession.ID.replace('Session::', '')}`
        : `${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/zoom`;
      
      const method = editingSession ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData)
      });

      if (response.ok) {
        await fetchSessions();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Error saving session:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (session: ZoomSession) => {
    setEditingSession(session);
    const startDate = dayjs(session.startDate);
    const endDate = dayjs(session.endDate);
    
    setFormData({
      title: session.title,
      description: session.description,
      startDate: startDate.format('YYYY-MM-DD'),
      startTime: startDate.format('HH:mm'),
      endDate: endDate.format('YYYY-MM-DD'),
      endTime: endDate.format('HH:mm'),
      zoomLink: session.zoomLink,
      recordingLink: session.recordingLink,
      recurring: session.recurring
    });
    setShowModal(true);
  };

  const handleDelete = async (sessionId: string) => {
    if (!confirm('Are you sure you want to delete this session?')) return;

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/zoom/${sessionId.replace('Session::', '')}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await fetchSessions();
      }
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingSession(null);
    setFormData({
      title: "",
      description: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      zoomLink: "",
      recordingLink: "",
      recurring: "one-time"
    });
  };

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format('dddd, MMMM D, YYYY');
  };

  const formatTime = (dateString: string) => {
    return dayjs(dateString).format('h:mm A');
  };

  // Filter sessions and recordings
  const zoomSessions = sessions.filter(s => s.zoomLink);
  const recordings = sessions.filter(s => s.recordingLink);

  if (loading && sessions.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
        <PageHeader title="Zoom" />
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Zoom">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("sessions")}
            className={`flex items-center px-4 py-2 rounded-md ${
              activeTab === "sessions"
                ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <VideoCameraIcon className="h-4 w-4 mr-2" />
            Sessions
          </button>
          <button
            onClick={() => setActiveTab("recordings")}
            className={`flex items-center px-4 py-2 rounded-md ${
              activeTab === "recordings"
                ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <CalendarIcon className="h-4 w-4 mr-2" />
            Recordings
          </button>
        </div>
      </PageHeader>

      <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            {activeTab === "sessions" ? "Zoom Sessions" : "Zoom Recordings"}
          </h2>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Add {activeTab === "sessions" ? "Session" : "Recording"}
          </button>
        </div>

        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-700">Name</th>
                <th className="text-left p-4 font-medium text-gray-700">Date & Time</th>
                <th className="text-left p-4 font-medium text-gray-700">Recurring</th>
                <th className="text-left p-4 font-medium text-gray-700">Link</th>
                <th className="text-left p-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(activeTab === "sessions" ? zoomSessions : recordings).length > 0 ? (
                (activeTab === "sessions" ? zoomSessions : recordings).map((session) => (
                  <tr key={session.ID} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4">
                      <div>
                        <div className="font-medium">{session.title}</div>
                        {session.description && (
                          <div className="text-sm text-gray-500">{session.description}</div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div>{formatDate(session.startDate)}</div>
                      <div className="text-sm text-gray-500">
                        {formatTime(session.startDate)} - {formatTime(session.endDate)}
                      </div>
                    </td>
                    <td className="p-4">
                      {session.recurring !== "one-time" ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {session.recurring}
                        </span>
                      ) : (
                        <span className="text-gray-500">One-time</span>
                      )}
                    </td>
                    <td className="p-4">
                      {(activeTab === "sessions" ? session.zoomLink : session.recordingLink) ? (
                        <a
                          href={activeTab === "sessions" ? session.zoomLink : session.recordingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {activeTab === "sessions" ? "Join Meeting" : "Watch Recording"}
                        </a>
                      ) : (
                        <span className="text-gray-400">No link</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(session)}
                          className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(session.ID)}
                          className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm font-medium text-red-600 shadow-sm hover:bg-gray-50"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No {activeTab} found. Click "Add {activeTab === "sessions" ? "Session" : "Recording"}" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingSession ? "Edit" : "Add"} {activeTab === "sessions" ? "Zoom Session" : "Recording"}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {activeTab === "sessions" 
                ? "Create a live Zoom session with meeting link and optional recording link"
                : "Add a recording with session details"
              }
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {activeTab === "sessions" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zoom Link (Live Session)
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.zoomLink}
                    onChange={(e) => setFormData({...formData, zoomLink: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="https://zoom.us/j/..."
                  />
                </div>
              )}

              {activeTab === "recordings" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Recording Link (YouTube/Video)
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.recordingLink}
                    onChange={(e) => setFormData({...formData, recordingLink: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="https://youtube.com/watch?v=..."
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Recurring</label>
                <select
                  value={formData.recurring}
                  onChange={(e) => setFormData({...formData, recurring: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="one-time">One-time</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="bi-weekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md transition disabled:opacity-50"
                >
                  {loading ? 'Saving...' : (editingSession ? 'Update' : 'Create')}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}