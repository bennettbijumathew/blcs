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
};


// We define the parameters we expect AFTER the potential Promise unwrapping.
// The top-level 'params' prop from Next.js is often treated as 'Promise<any> | undefined'
// even in client components for the App Router.
interface AnnouncementParams {
    announcementId: string;
}

interface AnnouncementPageProps {

  params: AnnouncementParams; // 
}

export default function AnnouncementPage({ params: rawParams }: AnnouncementPageProps): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Handle params that might be a Promise from Next.js's internal routing
  // The 'use' hook is designed for this pattern in React.
  const unwrappedParams = typeof (rawParams as Promise<AnnouncementParams>).then === 'function'
    ? use(rawParams as Promise<AnnouncementParams>)
    : (rawParams as AnnouncementParams); // Cast to our expected shape if not a promise

  const { announcementId } = unwrappedParams;

  const [announcement, setAnnouncement] = useState<DynamicAnnouncementData | null>(null);

  useEffect(() => {
    const foundAnnouncement = dynamicAnnouncementsData[announcementId];
    if (foundAnnouncement) {
      setAnnouncement(foundAnnouncement);
    } else {
      router.push('/student/classes/announcements');
    }
  }, [announcementId, router]);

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

      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{announcement.author}</h3>
            <p className="text-gray-500 text-sm">Posted {announcement.date}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {announcement.content.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mt-6"></div>
      </div>
    </div>
  );
}
