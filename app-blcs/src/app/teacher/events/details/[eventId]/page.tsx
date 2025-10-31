"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import dayjs from "dayjs";

interface EventData {
  ID: string;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}

interface ConsentData {
  ID: string;
  eventId: string;
  userId: string;
  status: 'yes' | 'no' | 'pending';
  updatedAt: string;
}

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = params.eventId as string;
  
  const [event, setEvent] = useState<EventData | null>(null);
  const [myConsentStatus, setMyConsentStatus] = useState<'yes' | 'no' | 'pending' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventDetails();
    fetchMyConsent();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/events/Event::${eventId}`);
      if (response.ok) {
        const data = await response.json();
        setEvent(data);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    }
  };

  const fetchMyConsent = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/events/Event::${eventId}/my-consent`);
      if (response.ok) {
        const data = await response.json();
        setMyConsentStatus(data.status || 'pending');
      }
    } catch (error) {
      console.error('Error fetching my consent:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateMyConsent = async (status: 'yes' | 'no') => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/events/Event::${eventId}/my-consent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        setMyConsentStatus(status);
      }
    } catch (error) {
      console.error('Error updating consent:', error);
    }
  };

  const parseDate = (dateValue: string) => {
    if (!dateValue) return dayjs();
    if (/^\d+$/.test(dateValue)) {
      return dayjs(parseInt(dateValue) * 1000);
    }
    return dayjs(dateValue);
  };

  if (loading) {
    return (
      <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
        <div className="text-center">Loading event details...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
        <div className="text-center text-red-600">Event not found</div>
      </div>
    );
  }

  const startDate = parseDate(event.startDate);
  const endDate = parseDate(event.endDate);

  return (
    <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Event Details</h1>
        <Link href="/teacher/events">
          <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition">
            Back to Events
          </button>
        </Link>
      </div>

      {/* Event Information */}
      <div className="bg-white rounded-lg border border-gray-300 p-6">
        <h2 className="text-xl font-semibold mb-4">{event.title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date & Time</label>
            <p className="text-gray-900">{startDate.format('MMMM D, YYYY [at] h:mm A')}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time</label>
            <p className="text-gray-900">{endDate.format('MMMM D, YYYY [at] h:mm A')}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <p className="text-gray-900">{event.location || 'Not specified'}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <span className={`inline-block px-2 py-1 rounded text-white text-sm ${
              startDate.isAfter(dayjs()) ? 'bg-green-600' : 'bg-red-600'
            }`}>
              {startDate.isAfter(dayjs()) ? 'Upcoming' : 'Past'}
            </span>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <p className="text-gray-900">{event.description || 'No description provided'}</p>
        </div>
      </div>

      {/* My Consent */}
      <div className="bg-white rounded-lg border border-gray-300 p-6">
        <h3 className="text-lg font-semibold mb-4">My Consent for this Event</h3>
        
        <div className="flex items-center gap-4">
          <span className="text-gray-700">Will you attend this event?</span>
          <div className="flex gap-2">
            <button
              onClick={() => updateMyConsent('yes')}
              className={`px-4 py-2 rounded-md transition ${
                myConsentStatus === 'yes' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-green-100'
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => updateMyConsent('no')}
              className={`px-4 py-2 rounded-md transition ${
                myConsentStatus === 'no' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-red-100'
              }`}
            >
              No
            </button>

          </div>
        </div>
        
        <p className="mt-3 text-sm text-gray-600">
          Your current response: <span className="font-medium">
            {myConsentStatus === null || myConsentStatus === 'pending' 
              ? 'Pending' 
              : myConsentStatus.charAt(0).toUpperCase() + myConsentStatus.slice(1)
            }
          </span>
        </p>
      </div>
    </div>
  );
}