'use client';

import { useState, useEffect, JSX, use } from 'react';
import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline';
import { useRouter, useSearchParams } from 'next/navigation';

interface DynamicAnnouncementData {
  id: number;
  title: string;
  content: string[];
  author: string;
  date: string;
}

// Mock data for announcements
const dynamicAnnouncementsData: Record<string, DynamicAnnouncementData> = {
  '1': {
    id: 1,
    title: 'Prayer',
    content: [
      'Heavenly Father, we come before You with humble hearts and open minds. Thank You for the gift of this day, for Your endless mercy and unending love. Guide us in our actions, fill us with compassion, and grant us wisdom to walk in Your light. May Your peace reign in our hearts and in the world around us. Strengthen us to serve others with kindness and grace. We trust in Your divine plan and seek Your presence in all that we do. Amen.',
    ],
    author: 'Kevin Knowles',
    date: 'Monday, 7 April 2025',
  },
  '2': {
    id: 2,
    title: 'Chess Club Meet!',
    content: [
      "Attention all chess enthusiasts! Join us this Wednesday at 5 PM in the main hall for our weekly Chess Club meeting. Whether you're a beginner or a seasoned player, everyone is welcome to participate. Bring your best strategies, and let's enjoy an evening of exciting matches and learning. Don't forget to bring your chess set if you have one! Looking forward to seeing you all there. Check out the tournament brackets and more details on our club page.",
    ],
    author: 'Zach Edey',
    date: 'Monday, 7 April 2025',
  },
  // Add more data as needed
};

// Define the shape of the params object
interface AnnouncementParams {
  announcementId: string;
}

// Custom type guard to check if an object is Promise-like
// This avoids using `any` directly in the type check logic
function isPromiseLike<T>(obj: unknown): obj is Promise<T> {
  return obj !== null && typeof obj === 'object' && typeof (obj as Promise<T>).then === 'function';
}

// The props for the page component, where 'params' can be a direct object or a Promise
interface AnnouncementPageProps {
  params: AnnouncementParams | Promise<AnnouncementParams>; // Updated to reflect the constraint
}

export default function AnnouncementPage({ params }: AnnouncementPageProps): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  let announcementId: string;

  // Conditionally unwrap 'params' using the 'use' hook if it's a Promise
  // Otherwise, use it directly as an object.
  // In most client components in Next.js App Router, 'params' will be a direct object.
  // The 'use' hook is typically for unwrapping Promises returned from Server Components or async data.
  if (isPromiseLike<AnnouncementParams>(params)) {
    const resolvedParams = use(params); // Use the `use` hook to unwrap the Promise
    announcementId = resolvedParams.announcementId;
  } else {
    // If it's not a Promise, it's the direct AnnouncementParams object
    announcementId = params.announcementId;
  }

  const [announcement, setAnnouncement] = useState<DynamicAnnouncementData | null>(null);

  // Fetch announcement data based on the ID
  useEffect(() => {
    const foundAnnouncement = dynamicAnnouncementsData[announcementId];
    if (foundAnnouncement) {
      setAnnouncement(foundAnnouncement);
    } else {
      // Redirect if not found
      console.error(`Announcement with ID "${announcementId}" not found. Redirecting.`);
      router.push('/student/classes/announcements');
    }
  }, [announcementId, router]); // Depend on announcementId and router

  // Handle back button
  const handleBackToAnnouncements = (): void => {
    const readTimestamp = searchParams.get('readTimestamp');
    const timestampParam = readTimestamp ? `&readTimestamp=${readTimestamp}` : '';
    router.push(`/student/classes/announcements?readId=${announcementId}${timestampParam}`);
  };

  if (!announcement) {
    return <div className="p-6 text-center text-gray-500">Loading announcement...</div>;
  }

  return (
    <div className="p-6">
      {/* Header */}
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

      {/* Content */}
      <div className="space-y-4">
        {/* Post header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{announcement.author}</h3>
            <p className="text-gray-500 text-sm">Posted {announcement.date}</p>
          </div>
        </div>

        {/* Announcement content */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {announcement.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Optional buttons */}
        <div className="flex gap-4 mt-6">
          {/* Add share, comment, print buttons if needed */}
        </div>
      </div>
    </div>
  );
}
