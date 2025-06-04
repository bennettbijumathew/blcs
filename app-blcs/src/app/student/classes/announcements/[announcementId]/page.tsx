'use client';

import { useState, useEffect, JSX, use } from 'react'; // 'use' hook imported from React
import { ChevronLeftIcon, UserIcon } from '@heroicons/react/24/outline'; // UserIcon is used
import { useRouter, useSearchParams } from 'next/navigation';
import QuickAccessSidebar from '@/components/student/quick-access/sidebar';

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

// Define the shape of the resolved params object
interface AnnouncementParams {
  announcementId: string;
}

// The props for the page component, aligning with Next.js's PageProps constraint
// `params` is typed as Promise<AnnouncementParams> | undefined to remove 'any'
interface AnnouncementPageProps {
  params: Promise<AnnouncementParams> | undefined;
}

export default function AnnouncementPage({ params }: AnnouncementPageProps): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Safely unwrap 'params' using the 'use' hook.
  // If 'params' is undefined (e.g., during initial render), default to an empty object.
  const resolvedParams: AnnouncementParams = (params ? use(params as Promise<AnnouncementParams>) : {}) as AnnouncementParams;
  const { announcementId } = resolvedParams;

  const [announcement, setAnnouncement] = useState<DynamicAnnouncementData | null>(null);

  // Fetch announcement data based on the ID
  useEffect(() => {
    // Ensure announcementId is available before attempting to fetch
    if (!announcementId) {
      console.warn("Announcement ID not available yet. Waiting for params to resolve.");
      return;
    }

    const foundAnnouncement = dynamicAnnouncementsData[announcementId];
    if (foundAnnouncement) {
      setAnnouncement(foundAnnouncement);
    } else {
      // Redirect if not found
      console.error(`Announcement with ID "${announcementId}" not found. Redirecting to announcements list.`);
      router.push('/student/classes/announcements');
    }
  }, [announcementId, router]); // Depend on announcementId and router

  // Handle back button
  const handleBackToAnnouncements = (): void => {
    const readTimestamp = searchParams.get('readTimestamp');
    const timestampParam = readTimestamp ? `&readTimestamp=${readTimestamp}` : '';
    router.push(`/student/classes/announcements?readId=${announcementId}${timestampParam}`);
  };

  // Render a loading state or redirect message if announcement data is not yet available
  if (!announcement) {
    return <div className="p-6 text-center text-gray-500">Loading announcement...</div>;
  }

  return (
    <div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>
        
      <div className="flex-1 border border-gray-400 rounded-lg p-6">
        {/* Header */}
        <div className="mb-4 pb-4 border-b-2 border-gray-500 flex items-center justify-between">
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
              <UserIcon className="w-6 h-6 text-gray-600" /> {/* UserIcon is now correctly used here */}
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
    </div>
  );
}
