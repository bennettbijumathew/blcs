'use client';

import { useState, useEffect, JSX, use } from 'react'; // Ensure 'use' is imported
import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline';
import { useRouter, useSearchParams } from 'next/navigation';

interface DynamicAnnouncementData {
  id: number;
  title: string;
  content: string[];
  author: string;
  date: string;
}

// Mock data for announcements. In a real application, this would come from an API or database.
const dynamicAnnouncementsData: Record<string, DynamicAnnouncementData> = {
  '1': { // Corresponds to Prayer (id: 1)
    id: 1,
    title: 'Prayer',
    content: [
      'Heavenly Father, we come before You with humble hearts and open minds. Thank You for the gift of this day, for Your endless mercy and unending love. Guide us in our actions, fill us with compassion, and grant us wisdom to walk in Your light. May Your peace reign in our hearts and in the world around us. Strengthen us to serve others with kindness and grace. We trust in Your divine plan and seek Your presence in all that we do. Amen.',
    ],
    author: 'Kevin Knowles',
    date: 'Monday, 7 April 2025',
  },
  '2': { // Corresponds to Chess Club Meet! (id: 2)
    id: 2,
    title: 'Chess Club Meet!',
    content: [
      "Attention all chess enthusiasts! Join us this Wednesday at 5 PM in the main hall for our weekly Chess Club meeting. Whether you're a beginner or a seasoned player, everyone is welcome to participate. Bring your best strategies, and let's enjoy an evening of exciting matches and learning. Don't forget to bring your chess set if you have one! Looking forward to seeing you all there. Check out the tournament brackets and more details on our club page.",
    ],
    author: 'Zach Edey',
    date: 'Monday, 7 April 2025',
  },
};

// Define the specific shape of the parameters we expect once the Promise is resolved.
interface AnnouncementParams {
  announcementId: string;
}

// --- THE CRITICAL FIX FOR THE TYPE ERROR ---
// We must declare 'params' as 'Promise<any>' in the component's props interface
// to satisfy Next.js's internal 'PageProps' constraint for top-level pages
// in the App Router, especially when they are client components.
interface AnnouncementPageProps {
  params: Promise<any>; // This satisfies Next.js's strict type expectation
}

export default function AnnouncementPage({ params }: AnnouncementPageProps): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Use React's `use` hook to unwrap the `params` Promise.
  // Immediately assert its type to `AnnouncementParams` to work with its specific properties.
  const { announcementId } = use(params) as AnnouncementParams;

  const [announcement, setAnnouncement] = useState<DynamicAnnouncementData | null>(null);

  // Effect to fetch and set the announcement data based on the ID.
  useEffect(() => {
    const foundAnnouncement = dynamicAnnouncementsData[announcementId];
    if (foundAnnouncement) {
      setAnnouncement(foundAnnouncement);
    } else {
      // Redirect to the main announcements page if the ID is not found.
      router.push('/student/classes/announcements');
    }
  }, [announcementId, router]); // Dependencies ensure this runs when ID or router changes

  // Handler for the "Back to Announcements" button.
  // It navigates back, optionally preserving a 'readTimestamp' search parameter.
  const handleBackToAnnouncements = (): void => {
    const readTimestamp = searchParams.get('readTimestamp');
    const timestampParam = readTimestamp ? `&readTimestamp=${readTimestamp}` : '';
    router.push(`/student/classes/announcements?readId=${announcementId}${timestampParam}`);
  };

  // Display a loading message while the announcement data is being fetched.
  if (!announcement) {
    return <div className="p-6 text-center text-gray-500">Loading announcement...</div>;
  }

  // Render the announcement content
  return (
    <div className="p-6">
      {/* Header section with announcement title and navigation */}
      <div className="mb-4 pb-2 border-b-2 border-gray-500 flex items-center justify-between">
        <h1 className="font-bold text-lg">{announcement.title}</h1>
        <button
          onClick={handleBackToAnnouncements}
          className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Announcements
        </button>
      </div>

      {/* Main content area of the announcement */}
      <div className="space-y-4">
        {/* Author and date information */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{announcement.author}</h3>
            <p className="text-gray-500 text-sm">Posted {announcement.date}</p>
          </div>
        </div>

        {/* The announcement's text content, rendered paragraph by paragraph */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {announcement.content.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Placeholder for any future action buttons (e.g., share, comment, print) */}
        <div className="flex gap-4 mt-6">
          {/* Add more interactive elements or buttons here if desired */}
        </div>
      </div>
    </div>
  );
}
}
