// src/app/student/classes/announcements/[announcementId]/page.tsx
'use client'

import { useState, useEffect, JSX, use } from "react" // Import 'use' hook
import { ChevronLeftIcon, UserIcon } from "@heroicons/react/24/outline"
import { useRouter, useSearchParams } from "next/navigation"

interface DynamicAnnouncementData {
  id: number
  title: string
  content: string[]
  author: string
  date: string
}

const dynamicAnnouncementsData: Record<string, DynamicAnnouncementData> = {
  "1": { // Corresponds to Prayer (id: 1)
    id: 1,
    title: "Prayer",
    content: [
      "Heavenly Father, we come before You with humble hearts and open minds. Thank You for the gift of this day, for Your endless mercy and unending love. Guide us in our actions, fill us with compassion, and grant us wisdom to walk in Your light. May Your peace reign in our hearts and in the world around us. Strengthen us to serve others with kindness and grace. We trust in Your divine plan and seek Your presence in all that we do. Amen.",
    ],
    author: "Kevin Knowles",
    date: "Monday, 7 April 2025",
  },
  "2": { // Corresponds to Chess Club Meet! (id: 2)
    id: 2,
    title: "Chess Club Meet!",
    content: [
      "Attention all chess enthusiasts! Join us this Wednesday at 5 PM in the main hall for our weekly Chess Club meeting. Whether you're a beginner or a seasoned player, everyone is welcome to participate. Bring your best strategies, and let's enjoy an evening of exciting matches and learning. Don't forget to bring your chess set if you have one! Looking forward to seeing you all there. Check out the tournament brackets and more details on our club page.",
    ],
    author: "Zach Edey",
    date: "Monday, 7 April 2025",
  },
};

// Define the props for the dynamic page, including 'params'
// The params can be either a direct object OR a Promise,
// consistent with how Next.js 14/15 handles this for server components,
// and how you're choosing to handle it with React's `use` in client components.
interface AnnouncementPageProps {
  params: { announcementId: string } | Promise<{ announcementId: string }>;
}

export default function AnnouncementPage({ params }: AnnouncementPageProps): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  // IMPORTANT FIX: Use React's `use` hook to unwrap the params Promise.
  // This is the correct way to handle params if they are passed as a Promise.
  const unwrappedParams = typeof (params as Promise<{ announcementId: string }>).then === 'function'
    ? use(params as Promise<{ announcementId: string }>)
    : (params as { announcementId: string });

  const { announcementId } = unwrappedParams; // Get the dynamic ID from the unwrapped object

  const [announcement, setAnnouncement] = useState<DynamicAnnouncementData | null>(null);

  useEffect(() => {
    const foundAnnouncement = dynamicAnnouncementsData[announcementId];
    if (foundAnnouncement) {
      setAnnouncement(foundAnnouncement);
    } else {
      router.push("/student/classes/announcements");
    }
  }, [announcementId, router]); // Depend on announcementId and router

  const handleBackToAnnouncements = (): void => {
    const readTimestamp = searchParams.get("readTimestamp");

    const timestampParam = readTimestamp ? `&readTimestamp=${readTimestamp}` : '';
    router.push(`/student/classes/announcements?readId=${announcementId}${timestampParam}`);
  };

  if (!announcement) {
    return <div className="p-6 text-center text-gray-500">Loading announcement...</div>;
  }

  return (
    <div className="p-6">
      {/* Header with title and back button */}
      <div className="h-fit mb-4 pb-2 border-b-2 border-gray-500 flex items-center justify-between">
        <h1 className="font-bold text-lg">{announcement.title}</h1>
        <button
          onClick={handleBackToAnnouncements}
          className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Announcements
        </button>
      </div>

      {/* Announcement Content */}
      <div className="space-y-4">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-300">
            <UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">{announcement.author}</h3>
            <p className="text-gray-500 text-sm">Posted {announcement.date}</p>
          </div>
        </div>

        {/* Text Content */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-gray-800 leading-relaxed space-y-4">
            {announcement.content.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Action Buttons (if any) */}
        <div className="flex gap-4 mt-6">
        </div>
      </div>
    </div>
  );
}
}
