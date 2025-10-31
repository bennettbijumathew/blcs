'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from "@/components/admin/sidebar";
import { 
  ArrowDownTrayIcon, 
  ArrowPathIcon,
  ChatBubbleLeftIcon,
  ExclamationTriangleIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

interface Feedback {
  id: string;
  rating: number;
  status: string;
  date: string;
  statusColor: string;
  statusIcon: React.ReactNode;
  guardianId?: string;
  studentId?: string;
  comment?: string;
  createdAt?: string;
}

interface FeedbackClientProps {
  feedbackData: Feedback[];
}

// Star rating component
const StarRating = ({ rating, maxRating = 10 }: { rating: number; maxRating?: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(maxRating)].map((_, index) => (
        <div key={index}>
          {index < rating ? (
            <StarIconSolid className="w-5 h-5 text-yellow-400" />
          ) : (
            <StarIcon className="w-5 h-5 text-gray-300" />
          )}
        </div>
      ))}
      <span className="text-sm text-gray-500 ml-2">({rating})</span>
    </div>
  );
};

// Status badge component
const StatusBadge = ({ status, statusColor, statusIcon }: {
  status: string;
  statusColor: string;
  statusIcon: React.ReactNode;
}) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
      <span className="mr-1">{statusIcon}</span>
      {status}
    </span>
  );
};

// Pagination component
const Pagination = ({ currentPage, totalPages, onPageChange }: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex justify-center items-center space-x-2 mt-6">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &lt;
      </button>
      
      {[...Array(totalPages)].map((_, index) => {
        const pageNum = index + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1 rounded ${
              currentPage === pageNum
                ? 'bg-gray-200 text-gray-900 font-medium'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {pageNum}
          </button>
        );
      })}
      
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &gt;
      </button>
    </div>
  );
};

export default function FeedbackClient({ feedbackData }: FeedbackClientProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  
  const rowsPerPage = 5;
  const totalPages = Math.ceil(feedbackData.length / rowsPerPage);
  
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentFeedback = feedbackData.slice(startIndex, startIndex + rowsPerPage);

  const totalFeedback = feedbackData.length;
  const newFeedback = feedbackData.filter(item => item.status === "New").length;

  const handleExport = () => {
    const cleanedData = feedbackData.map(item => ({
      id: item.id,
      rating: item.rating,
      status: item.status,
      date: item.date,
      guardianId: item.guardianId,
      studentId: item.studentId,
      comment: item.comment,
      createdAt: item.createdAt
    }));

    const dataStr = JSON.stringify(cleanedData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `feedback-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleRowClick = (feedbackId: string) => {
    router.push(`/admin/feedback/${feedbackId}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      <div className="flex-1">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Feedback View</h1>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleExport}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
              >
                <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                Export
              </button>
              <button
                onClick={handleRefresh}
                className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300 transition-colors"
              >
                <ArrowPathIcon className="w-4 h-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Feedback Content */}
        <div className="p-6">
          {/* summary cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* total feedback card */}
            <div className="bg-white rounded-lg border border-gray-300 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{totalFeedback}</p>
                  <p className="text-gray-600 font-medium">Total Feedback</p>
                </div>
                <div className="text-gray-400">
                  <ChatBubbleLeftIcon className="w-8 h-8" />
                </div>
              </div>
            </div>

            {/* new feedback card */}
            <div className="bg-white rounded-lg border border-gray-300 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{newFeedback}</p>
                  <p className="text-gray-600 font-medium">New Feedback</p>
                </div>
                <div className="text-gray-400">
                  <ExclamationTriangleIcon className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>

          {/* feedback table */}
          <div className="bg-white rounded-lg border border-gray-300">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Parent & Guardian Feedback</h3>
            </div>

            {currentFeedback.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Feedback ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rating
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {currentFeedback.map((feedback) => (
                        <tr 
                          key={feedback.id} 
                          onClick={() => handleRowClick(feedback.id)}
                          className="hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {feedback.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <StarRating rating={feedback.rating} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <StatusBadge 
                              status={feedback.status}
                              statusColor={feedback.statusColor}
                              statusIcon={feedback.statusIcon}
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {feedback.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 py-4 border-t border-gray-200">
                  <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </>
            ) : (
              <div className="px-6 py-12 text-center text-gray-500">
                No feedback data available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}