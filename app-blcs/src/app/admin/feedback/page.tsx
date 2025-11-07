export const dynamic = "force-dynamic"

import FeedbackClient from "./FeedbackClient"
import { 
  ExclamationTriangleIcon,
  EyeIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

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

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

// Helper function to get status styling
const getStatusStyling = (status: string) => {
  switch (status.toLowerCase()) {
    case 'new':
      return {
        color: 'bg-blue-100 text-blue-800',
        icon: <ExclamationTriangleIcon className="w-4 h-4" />
      };
    case 'reviewed':
      return {
        color: 'bg-yellow-100 text-yellow-800',
        icon: <EyeIcon className="w-4 h-4" />
      };
    case 'responded':
      return {
        color: 'bg-green-100 text-green-800',
        icon: <CheckCircleIcon className="w-4 h-4" />
      };
    case 'pending':
      return {
        color: 'bg-red-100 text-red-800',
        icon: <ClockIcon className="w-4 h-4" />
      };
    default:
      return {
        color: 'bg-gray-100 text-gray-800',
        icon: <ClockIcon className="w-4 h-4" />
      };
  }
};

async function getFeedbackData(): Promise<Feedback[]> {
  try {
    const response = await fetch(`${apiLink}/admin/feedback`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch feedback: ${response.status}`)
      return []
    }
    
    type BackendFeedback = Partial<Feedback> & {
    feedbackId?: string;
    ID?: string;
    };

    const data: BackendFeedback[] = await response.json();
    console.log("Received feedback data:", data);

    const transformedData: Feedback[] = data.map((item) => {
      const statusStyling = getStatusStyling(item.status ?? 'new');

      return {
        id: item.id || item.feedbackId || item.ID || Math.random().toString(),
        rating: item.rating ?? 0,
        status: item.status ?? 'New',
        date: item.date ?? new Date(item.createdAt ?? Date.now()).toLocaleDateString('en-GB'),
        statusColor: statusStyling.color,
        statusIcon: statusStyling.icon,
        guardianId: item.guardianId,
        studentId: item.studentId,
        comment: item.comment,
        createdAt: item.createdAt
      };
    });

    
    return transformedData || []
  } catch (error) {
    console.error("Error fetching feedback:", error)
    return []
  }
}

export default async function FeedbackPage() {
  const feedbackData = await getFeedbackData()
  
  return <FeedbackClient feedbackData={feedbackData} />
}