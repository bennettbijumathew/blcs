export const dynamic = "force-dynamic"

import FeedbackDetailsClient from "./FeedbackDetailsClient"
import { 
  ExclamationTriangleIcon,
  EyeIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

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
  viewedAt?: string;
  satisfaction?: string;
  progress?: string;
  questions?: {
    q0?: string;
    q1?: string;
    q2?: string;
    q3?: string;
    q4?: string;
    q5?: string;
    q6?: string;
    q7?: string;
    q8?: string;
  };
  textareas?: {
    textarea0?: string;
    textarea1?: string;
    textarea2?: string;
  };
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

async function getFeedbackDetails(feedbackId: string): Promise<FeedbackDetails | null> {
  try {
    const response = await fetch(`${apiLink}/admin/feedback/${feedbackId}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch feedback details: ${response.status}`)
      return null
    }
    
    const data: any = await response.json();
    console.log("Received feedback details:", data);

    // Determine status based on available data
    const status = data.status || 'New';
    const statusStyling = getStatusStyling(status);

    // Parse rating - handle both number and string formats
    let rating = 0;
    if (data.rating) {
      rating = typeof data.rating === 'string' ? parseInt(data.rating) : data.rating;
    }

    // Combine all textarea fields into a single comment
    const comments = [
      data.textarea0,
      data.textarea1,
      data.textarea2
    ].filter(Boolean).join('\n\n');

    const transformedData: FeedbackDetails = {
      id: data.id || data.feedbackId || data.ID || feedbackId,
      rating: rating,
      status: status,
      date: data.date || data.createdAt || new Date().toLocaleDateString('en-GB'),
      statusColor: statusStyling.color,
      statusIcon: statusStyling.icon,
      guardianId: data.guardianId,
      studentId: data.studentId,
      comment: comments || data.comment,
      createdAt: data.createdAt,
      satisfaction: data.satisfaction,
      progress: data.progress,
      questions: {
        q0: data.q0,
        q1: data.q1,
        q2: data.q2,
        q3: data.q3,
        q4: data.q4,
        q5: data.q5,
        q6: data.q6,
        q7: data.q7,
        q8: data.q8,
      },
      textareas: {
        textarea0: data.textarea0,
        textarea1: data.textarea1,
        textarea2: data.textarea2,
      }
    };
    
    return transformedData
  } catch (error) {
    console.error("Error fetching feedback details:", error)
    return null
  }
}

export default async function FeedbackDetailsPage({ 
  params 
}: { 
  params: { feedbackId: string } 
}) {
  const feedback = await getFeedbackDetails(params.feedbackId)
  
  return <FeedbackDetailsClient feedback={feedback} />
}