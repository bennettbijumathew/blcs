'use client'

import PageHeader from "@/components/teacher/page/header";
import { CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, PlusIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { CheckCircleIcon as CheckCircleIconSolid } from "@heroicons/react/24/solid";
import dayjs from "dayjs";
import { useState} from "react";
import useSWR, { mutate } from "swr";
import Link from "next/link";
import { useAuth } from "@/lib/useAuth";

interface SchoolAction {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  acknowledgedByCurrentTeacher: boolean;
  totalAcknowledgments: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function TeacherSchoolActionsPage() {
  const { user, loading } = useAuth();
  const teacherId = user?.userId || 'teacher1';
  
  const { data: actions = [], error } = useSWR<SchoolAction[]>(
    teacherId ? `${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions?teacherId=${teacherId}` : null, 
    fetcher
  );
  const [filter, setFilter] = useState<'all' | 'pending' | 'acknowledged'>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'high' | 'medium' | 'low'
  });

  const handleAcknowledge = async (actionId: string) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions/${actionId}/acknowledge`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ teacherId }),
      });
      mutate(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions?teacherId=${teacherId}`);
    } catch (error) {
      console.error('Error acknowledging action:', error);
    }
  };

  const handleCreateAction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      setFormData({ title: '', description: '', priority: 'medium' });
      setShowCreateForm(false);
      mutate(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions?teacherId=${teacherId}`);
    } catch (error) {
      console.error('Error creating action:', error);
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      case 'medium':
        return <InformationCircleIcon className="w-5 h-5 text-yellow-500" />;
      case 'low':
        return <InformationCircleIcon className="w-5 h-5 text-blue-500" />;
      default:
        return <InformationCircleIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-red-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'low':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const filteredActions = actions.filter(action => {
    if (filter === 'pending') return !action.acknowledgedByCurrentTeacher;
    if (filter === 'acknowledged') return action.acknowledgedByCurrentTeacher;
    return true;
  });

  const pendingCount = actions.filter(action => !action.acknowledgedByCurrentTeacher).length;

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load school actions</div>;
  if (!user) return <div className="p-4 text-red-600">Please log in to view school actions</div>;

  return (
    <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="School Actions">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Create Action
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-md text-sm ${
                filter === 'all' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All ({actions.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1 rounded-md text-sm ${
                filter === 'pending' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('acknowledged')}
              className={`px-3 py-1 rounded-md text-sm ${
                filter === 'acknowledged' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Acknowledged ({actions.length - pendingCount})
            </button>
          </div>
        </div>
      </PageHeader>

      {showCreateForm && (
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Create New School Action</h3>
          <form onSubmit={handleCreateAction} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as 'high' | 'medium' | 'low' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Create Action
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <main className="flex flex-col gap-4">
        {pendingCount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
              <span className="font-medium text-red-800">
                You have {pendingCount} pending action{pendingCount !== 1 ? 's' : ''} requiring acknowledgment
              </span>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {filteredActions.length > 0 ? (
            filteredActions.map((action) => (
              <div
                key={action.id}
                className={`border rounded-lg p-6 ${getPriorityColor(action.priority)} ${
                  action.acknowledgedByCurrentTeacher ? 'opacity-75 bg-gray-50' : ''
                } hover:shadow-md transition-shadow cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-4">
                  <Link href={`/teacher/schoolactions/${action.id}`} className="flex items-start gap-3 flex-1">
                    {getPriorityIcon(action.priority)}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-green-600 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {dayjs(action.createdAt).format('MMM D, YYYY')}
                      </p>
                    </div>
                    <ChevronRightIcon className="w-5 h-5 text-gray-400 ml-auto" />
                  </Link>
                  
                  <div className="flex flex-col items-end gap-2">
                    {action.acknowledgedByCurrentTeacher ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircleIconSolid className="w-5 h-5" />
                        <span className="text-sm font-medium">Acknowledged</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAcknowledge(action.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                      >
                        <CheckCircleIcon className="w-4 h-4" />
                        Acknowledge
                      </button>
                    )}
                    {action.totalAcknowledgments > 0 && (
                      <span className="text-xs text-gray-500">
                        {action.totalAcknowledgments} teacher{action.totalAcknowledgments !== 1 ? 's' : ''} acknowledged
                      </span>
                    )}
                  </div>
                </div>

                <Link href={`/teacher/schoolactions/${action.id}`}>
                  <p className="text-gray-700 leading-relaxed mb-4 hover:text-gray-900 transition-colors">
                    {action.description}
                  </p>
                </Link>

                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  action.priority === 'high' 
                    ? 'bg-red-100 text-red-800'
                    : action.priority === 'medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {action.priority.toUpperCase()} PRIORITY
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              <InformationCircleIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>No school actions to display.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}