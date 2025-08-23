"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import AdminSidebar from "@/components/admin/sidebar";

// Define types
interface Child {
  fullName: string;
  enrolledClasses: string;
  additionalInformation: string;
}

interface ContactInfo {
  address: string;
  phoneNumber: string;
  email: string;
}

interface Guardian {
  id: string;
  firstName: string;
  lastName: string;
  children: Child[];
  contactInfo: ContactInfo;
}

// Extended guardian data with additional information for detail view
const guardiansDetailData: Record<string, Guardian> = {
  g001: {
    id: "001",
    firstName: "Bianca",
    lastName: "Hull",
    children: [
      {
        fullName: "Coco Hull",
        enrolledClasses: "CH1824, EN6834, MH467",
        additionalInformation: "Diabetic Type A",
      },
    ],
    contactInfo: {
      address: "43 Forester Lane",
      phoneNumber: "406-923-6541",
      email: "jhunt@bices.teachers.edu.au",
    },
  },
  // ... keep rest of your guardians unchanged
};

export default function GuardianDetail() {
  const router = useRouter();
  const params = useParams();
  const guardianId = params?.guardianId as string;

  // ✅ use Guardian | null instead of any
  const [guardian, setGuardian] = useState<Guardian | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (guardianId) {
      const foundGuardian =
        guardiansDetailData[guardianId as keyof typeof guardiansDetailData];
      setGuardian(foundGuardian || null);
      setLoading(false);
    }
  }, [guardianId]);

  const handleEdit = () => {
    router.push(`/admin/guardians/${guardianId}/edit`);
  };

  const handleRemove = () => {
    if (window.confirm("Are you sure you want to remove this guardian?")) {
      router.push("/admin/guardians");
    }
  };

  const handleBackToGuardians = () => {
    router.push("/admin/guardians");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (!guardian) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Guardian Not Found
            </h2>
            <button
              onClick={handleBackToGuardians}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Back to Guardians
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToGuardians}
                className="text-gray-600 hover:text-gray-800 text-sm font-medium"
              >
                ← Back to Guardians
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">
                Guardians
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Guardian Detail Content */}
        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex space-x-3 mb-6">
            <button
              onClick={handleEdit}
              className="px-6 py-2 bg-green-700 text-white font-medium rounded-md hover:bg-green-800 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleRemove}
              className="px-6 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors flex items-center space-x-2"
            >
              <span>—</span>
              <span>Remove</span>
            </button>
          </div>

          {/* Guardian Info Card */}
          <div className="bg-white rounded-lg border border-gray-300 p-6 mb-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">
                  Avatar
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {guardian.firstName} {guardian.lastName}
                </h2>
                <p className="text-gray-600">Guardian ID: {guardian.id}</p>
              </div>
            </div>

            {/* Children Section */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Children
              </h3>
              {guardian.children.map((child, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
                >
                  <div>
                    <span className="font-medium text-gray-700">
                      Full Name:
                    </span>
                    <p className="text-gray-900">{child.fullName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">
                      Enrolled Classes:
                    </span>
                    <p className="text-gray-900">{child.enrolledClasses}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">
                      Additional Information:
                    </span>
                    <p className="text-gray-900">
                      {child.additionalInformation}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information & Addressing
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Address:</span>
                  <p className="text-gray-900">
                    {guardian.contactInfo.address}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">
                    Phone Number:
                  </span>
                  <p className="text-blue-600 hover:text-blue-800 cursor-pointer">
                    {guardian.contactInfo.phoneNumber}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-blue-600 hover:text-blue-800 cursor-pointer">
                    {guardian.contactInfo.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
