"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import dayjs from "dayjs";

interface EventDetail {
  eventId: string;
  name: string;
  date: string;
  location: string;
  description: string;
}

interface Consent {
  eventId: string;
  status: "Pending" | "Approved" | "Declined";
}

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.eventId as string;
  
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [consent, setConsent] = useState<Consent>({ eventId, status: "Pending" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventDetail = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/events`);
        
        if (response.ok) {
          const data = await response.json();
          const eventData = data.find((item: any) => 
            item.METADATA === 'Details' && item.ID?.replace('Event::', '') === eventId
          );
          
          if (eventData) {
            setEvent({
              eventId,
              name: eventData.title || "Untitled Event",
              date: eventData.startDate || new Date().toISOString(),
              location: eventData.location || "TBD",
              description: eventData.description || "No description available"
            });
          }
        }
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    // Load saved consent from localStorage
    const savedConsents = localStorage.getItem('guardian-consents');
    if (savedConsents) {
      try {
        const consents = JSON.parse(savedConsents);
        const savedConsent = consents.find((c: any) => c.eventId === eventId);
        if (savedConsent) {
          setConsent(savedConsent);
        }
      } catch (error) {
        console.error('Error loading saved consent:', error);
      }
    }

    fetchEventDetail();
  }, [eventId]);

  const updateConsent = async (status: "Approved" | "Declined") => {
    // Update local state immediately
    setConsent({ eventId, status });
    
    // Save to localStorage as backup
    const savedConsents = localStorage.getItem('guardian-consents');
    let consents = [];
    if (savedConsents) {
      try {
        consents = JSON.parse(savedConsents);
      } catch (error) {
        console.error('Error parsing saved consents:', error);
      }
    }
    
    const existingIndex = consents.findIndex((c: any) => c.eventId === eventId);
    if (existingIndex >= 0) {
      consents[existingIndex] = { eventId, status };
    } else {
      consents.push({ eventId, status });
    }
    
    localStorage.setItem('guardian-consents', JSON.stringify(consents));
    
    // Save to DynamoDB via API
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/guardian/events/Event::${eventId}/consent`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          consentGiven: status === "Approved",
          guardianId: "Guardian::2" // This should be the actual guardian ID from session
        })
      });
      
      if (!response.ok) {
        console.error("Failed to save consent to database:", response.status);
      }
    } catch (error) {
      console.error("Error saving consent to database:", error);
    }
  };

  if (loading) {
    return <div className="p-4 text-center">Loading event details...</div>;
  }

  if (!event) {
    return <div className="p-4 text-center">Event not found</div>;
  }

  const eventDate = dayjs(event.date);

  return (
    <div className="flex flex-1 flex-col m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold">Event Details</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">{event.name}</h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <p className="text-gray-900">{eventDate.format("dddd, MMMM D, YYYY")}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <p className="text-gray-900">{event.location}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-block px-2 py-1 rounded text-sm ${
                  eventDate.isAfter(dayjs(), "day")
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}>
                  {eventDate.isAfter(dayjs(), "day") ? "Upcoming" : "Previous"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Consent Status</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Status</label>
                <span className={`px-3 py-2 rounded text-sm font-medium ${
                  consent.status === "Approved" ? "bg-green-100 text-green-800" :
                  consent.status === "Declined" ? "bg-red-100 text-red-800" :
                  "bg-yellow-100 text-yellow-800"
                }`}>
                  {consent.status}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Update Consent</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => updateConsent("Approved")}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                    disabled={consent.status === "Approved"}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateConsent("Declined")}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                    disabled={consent.status === "Declined"}
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-gray-700 leading-relaxed">{event.description}</p>
        </div>
      </div>
    </div>
  );
}