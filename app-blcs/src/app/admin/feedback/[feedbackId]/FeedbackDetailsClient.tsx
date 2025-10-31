'use client'
import { useRouter } from 'next/navigation';
import AdminSidebar from "@/components/admin/sidebar";
import { 
  ArrowLeftIcon,
  ChatBubbleLeftIcon,
  UserIcon,
  CalendarIcon,
  StarIcon as StarIconOutline,
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

interface FeedbackDetails {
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

interface FeedbackDetailsClientProps {
  feedback: FeedbackDetails | null;
}

// Star rating component
const StarRating = ({ rating, maxRating = 10 }: { rating: number; maxRating?: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(maxRating)].map((_, index) => (
        <div key={index}>
          {index < rating ? (
            <StarIconSolid className="w-6 h-6 text-yellow-400" />
          ) : (
            <StarIconOutline className="w-6 h-6 text-gray-300" />
          )}
        </div>
      ))}
      <span className="text-lg text-gray-600 ml-3 font-medium">{rating} out of {maxRating}</span>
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
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>
      <span className="mr-1.5">{statusIcon}</span>
      {status}
    </span>
  );
};

export default function FeedbackDetailsClient({ feedback }: FeedbackDetailsClientProps) {
  const router = useRouter();

  if (!feedback) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <ChatBubbleLeftIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Feedback Not Found</h2>
            <p className="text-gray-600 mb-6">The feedback you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push('/admin/feedback')}
              className="inline-flex items-center px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Feedback List
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/admin/feedback')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-semibold text-gray-900">Feedback Details</h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-w-4xl">
          {/* Main Details Card */}
          <div className="bg-white rounded-lg border border-gray-300 shadow-sm mb-6">
            <div className="px-6 py-5 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Feedback Information</h2>
                <StatusBadge 
                  status={feedback.status}
                  statusColor={feedback.statusColor}
                  statusIcon={feedback.statusIcon}
                />
              </div>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* Feedback ID */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Feedback ID
                </label>
                <p className="text-base text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border border-gray-200">
                  {feedback.id}
                </p>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  Rating
                </label>
                <StarRating rating={feedback.rating} />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  <CalendarIcon className="w-4 h-4 inline mr-1" />
                  Submission Date
                </label>
                <p className="text-base text-gray-900">
                  {feedback.date}
                  {feedback.createdAt && (
                    <span className="text-sm text-gray-500 ml-2">
                      ({new Date(feedback.createdAt).toLocaleString('en-GB')})
                    </span>
                  )}
                </p>
              </div>

              {/* Guardian ID */}
              {feedback.guardianId && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    <UserIcon className="w-4 h-4 inline mr-1" />
                    Guardian ID
                  </label>
                  <p className="text-base text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border border-gray-200">
                    {feedback.guardianId}
                  </p>
                </div>
              )}

              {/* Student ID */}
              {feedback.studentId && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    <UserIcon className="w-4 h-4 inline mr-1" />
                    Student ID
                  </label>
                  <p className="text-base text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border border-gray-200">
                    {feedback.studentId}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Comment Card */}
          <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
            <div className="px-6 py-5 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                <ChatBubbleLeftIcon className="w-5 h-5 inline mr-2" />
                Feedback Comment
              </h2>
            </div>
            <div className="px-6 py-5">
              {feedback.comment ? (
                <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                  {feedback.comment}
                </p>
              ) : (
                <p className="text-gray-500 italic">
                  No comment provided
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}