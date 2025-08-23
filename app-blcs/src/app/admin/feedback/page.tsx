'use client'
import { useState } from 'react';
import AdminSidebar from "@/components/admin/sidebar";
import { 
  ArrowDownTrayIcon, 
  ArrowPathIcon,
  ChatBubbleLeftIcon,
  ExclamationTriangleIcon,
  StarIcon,
  EyeIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

// temp fluff data
const feedbackData = [
  {
    id: "ID:01",
    rating: 5,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800",
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
  {
    id: "ID:02", 
    rating: 4,
    status: "Reviewed",
    date: "20/3/2025",
    statusColor: "bg-yellow-100 text-yellow-800",
    statusIcon: <EyeIcon className="w-4 h-4" />
  },
  {
    id: "ID:03",
    rating: 3,
    status: "Responded", 
    date: "20/3/2025",
    statusColor: "bg-green-100 text-green-800",
    statusIcon: <CheckCircleIcon className="w-4 h-4" />
  },
  {
    id: "ID:04",
    rating: 4,
    status: "Pending",
    date: "20/3/2025", 
    statusColor: "bg-red-100 text-red-800",
    statusIcon: <ClockIcon className="w-4 h-4" />
  },
  {
    id: "ID:05",
    rating: 4,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800", 
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
  {
    id: "ID:06",
    rating: 4,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800", 
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
  {
    id: "ID:07",
    rating: 4,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800", 
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
  {
    id: "ID:08",
    rating: 4,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800", 
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
  {
    id: "ID:09",
    rating: 4,
    status: "New",
    date: "20/3/2025",
    statusColor: "bg-blue-100 text-blue-800", 
    statusIcon: <ExclamationTriangleIcon className="w-4 h-4" />
  },
];

// Star rating component
const StarRating = ({ rating, maxRating = 5 }: { rating: number; maxRating?: number }) => {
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

export default function FeedbackView() {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5; // how many rows per page
  const totalPages = Math.ceil(feedbackData.length / rowsPerPage);
  
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentFeedback = feedbackData.slice(startIndex, startIndex + rowsPerPage);

  const totalFeedback = feedbackData.length;
  const newFeedback = feedbackData.filter(item => item.status === "New").length;

  const handleExport = () => {
    // back end connection goes here
    console.log("Exporting feedback data...");
  };

  const handleRefresh = () => {
    // back end copnnection goes here
    console.log("Refreshing feedback data...");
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
                    <tr key={feedback.id} className="hover:bg-gray-50 transition-colors">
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
          </div>
        </div>
      </div>
    </div>
  );
}
