"use client";

export const dynamic = "force-dynamic"

import { useEffect, useState } from "react";
import { UserIcon } from "@heroicons/react/24/outline";
import Sidebar from "@/components/guardian/common/sidebar";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";

interface Teacher {
  firstName: string
  lastName: string
  email: string
}

export default function ParentCommunicationPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await fetch("http://localhost:3000/guardian/communication");
        if (response.ok) {
          const data = await response.json();
          setTeachers(data);
        }
      } catch (error) {
        console.error("Error fetching teachers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <NavHeader />
        <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
          <Sidebar />
          <div className="flex-1 overflow-hidden">
            <main className="overflow-y-auto px-4 py-6 lg:px-8">
              <div className="w-full lg:max-w-7xl lg:mx-auto">
                <div className="text-center py-8">Loading...</div>
              </div>
            </main>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavHeader />
      <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
        <Sidebar />
        <div className="flex-1 overflow-hidden">
          <main className="overflow-y-auto px-4 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Teacher Communication
              </h1>

              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Available Teachers
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Contact your child&apos;s teachers directly
                  </p>
                </div>

                <div className="p-6">
                  {teachers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {teachers.map((teacher, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 rounded-lg p-4 border hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                              <UserIcon className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {teacher.firstName} {teacher.lastName}
                              </p>
                              <p className="text-sm text-gray-500 truncate">
                                {teacher.email}
                              </p>
                            </div>
                          </div>
                          <div className="mt-3">
                            <a
                              href={`mailto:${teacher.email}`}
                              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                            >
                              Send Email
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <UserIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-700 mb-2">
                        No Teachers Found
                      </h3>
                      <p className="text-gray-500">
                        No teachers are currently available for communication.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}