"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import dayjs from "dayjs";
import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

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

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK; 

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = params.eventId as string;
  
  const [event, setEvent] = useState<EventData | null>(null);
  const [myConsentStatus, setMyConsentStatus] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventDetails();
    fetchMyConsent();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      const response = await fetch(`${apiLink}/teacher/events/Event::${eventId}`);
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
      const response = await fetch(`${apiLink}/teacher/events/Event::${eventId}/consent`, {        
        credentials: "include"
      });
      if (response.ok) {
        const data = await response.json();

        if (data[0] === undefined) {
          setMyConsentStatus(null)
          return
        }

        setMyConsentStatus(data[0].consentGiven);
      }
    } catch (error) {
      console.error('Error fetching my consent:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateMyConsent = async (status: boolean | null) => {
    try {
      const response = await fetch(`${apiLink}/teacher/events/Event::${eventId}/consent`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          consentGiven: status,
        }),
        credentials: "include"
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
      <PageHeader title={event.title}>
          <Link
              href="/teacher/events"
              className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
              <ChevronLeftIcon className="w-4 h-4" />
              Back to Events
          </Link>
      </PageHeader>

      {/* Event Information */}
      <div className="bg-white rounded-lg border border-gray-400 p-6">        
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
      <div className="bg-white rounded-lg border border-gray-400 p-6">
        <h3 className="text-lg font-semibold mb-4">My Consent for this Event</h3>
        
        <div className="flex items-center gap-4">
          <div className="text-gray-700">Will you attend this event?
            <p className="text-xs">
              {myConsentStatus == null && "Pending Confirmation"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => updateMyConsent(true)}
              className={`px-4 py-2 rounded-md transition ${
                myConsentStatus === true
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-green-100'
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => updateMyConsent(false)}
              className={`px-4 py-2 rounded-md transition ${
                myConsentStatus === false
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-red-100'
              }`}
            >
              No
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}