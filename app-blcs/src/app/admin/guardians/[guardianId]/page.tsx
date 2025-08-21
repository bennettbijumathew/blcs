'use client'
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from "@/components/admin/sidebar";

// Extended guardian data with additional information for detail view. Will need to be reworked for back end
const guardiansDetailData = {
  "g001": {
    id: "001",
    firstName: "Bianca",
    lastName: "Hull",
    children: [
      {
        fullName: "Coco Hull",
        enrolledClasses: "CH1824, EN6834, MH467",
        additionalInformation: "Diabetic Type A"
      }
    ],
    contactInfo: {
      address: "43 Forester Lane",
      phoneNumber: "406-923-6541",
      email: "jhunt@bices.teachers.edu.au"
    }
  },
  "g002": {
    id: "002",
    firstName: "Jeff",
    lastName: "Fritz",
    children: [
      {
        fullName: "Bruce Fritz",
        enrolledClasses: "CH1825, EN6835, MH468",
        additionalInformation: "No allergies"
      }
    ],
    contactInfo: {
      address: "128 Oak Street",
      phoneNumber: "508-431-7620",
      email: "jfritz@bices.teachers.edu.au"
    }
  },
  "g003": {
    id: "003",
    firstName: "Hinata",
    lastName: "Connelly",
    children: [
      {
        fullName: "Hina Connelly",
        enrolledClasses: "CH1826, EN6836, MH469",
        additionalInformation: "Lactose intolerant"
      }
    ],
    contactInfo: {
      address: "567 Pine Avenue",
      phoneNumber: "612-295-8801",
      email: "hconnelly@bices.teachers.edu.au"
    }
  },
  "g004": {
    id: "004",
    firstName: "Robert",
    lastName: "O'Reilly",
    children: [
      {
        fullName: "Erika O'Reilly",
        enrolledClasses: "CH1827, EN6837, MH470",
        additionalInformation: "Asthmatic"
      }
    ],
    contactInfo: {
      address: "890 Maple Drive",
      phoneNumber: "725-903-4478",
      email: "roreilly@bices.teachers.edu.au"
    }
  },
  "g005": {
    id: "005",
    firstName: "Bob",
    lastName: "Lowry",
    children: [
      {
        fullName: "Bert Lowry",
        enrolledClasses: "CH1828, EN6838, MH471",
        additionalInformation: "No medical conditions"
      }
    ],
    contactInfo: {
      address: "234 Elm Street",
      phoneNumber: "413-768-2195",
      email: "blowry@bices.teachers.edu.au"
    }
  },
  "g006": {
    id: "006",
    firstName: "Varay",
    lastName: "Forester",
    children: [
      {
        fullName: "Cora Forester",
        enrolledClasses: "CH1829, EN6839, MH472",
        additionalInformation: "Peanut allergy"
      }
    ],
    contactInfo: {
      address: "456 Cedar Lane",
      phoneNumber: "936-204-5877",
      email: "vforester@bices.teachers.edu.au"
    }
  },
  "g007": {
    id: "007",
    firstName: "Kevin",
    lastName: "Mckee",
    children: [
      {
        fullName: "Romana Mckee",
        enrolledClasses: "CH1830, EN6840, MH473",
        additionalInformation: "No known allergies"
      }
    ],
    contactInfo: {
      address: "789 Birch Road",
      phoneNumber: "278-619-3008",
      email: "kmckee@bices.teachers.edu.au"
    }
  },
  "g008": {
    id: "008",
    firstName: "Jessica",
    lastName: "Dixon",
    children: [
      {
        fullName: "Jackson Dixon",
        enrolledClasses: "CH1831, EN6841, MH474",
        additionalInformation: "Wears glasses"
      }
    ],
    contactInfo: {
      address: "321 Willow Street",
      phoneNumber: "810-553-7429",
      email: "jdixon@bices.teachers.edu.au"
    }
  },
  "g009": {
    id: "009",
    firstName: "Shiny",
    lastName: "Jenkins",
    children: [
      {
        fullName: "Aminah Jenkins",
        enrolledClasses: "CH1832, EN6842, MH475",
        additionalInformation: "Vegetarian diet"
      }
    ],
    contactInfo: {
      address: "654 Poplar Avenue",
      phoneNumber: "973-284-1672",
      email: "sjenkins@bices.teachers.edu.au"
    }
  }
};

export default function GuardianDetail() {
  const router = useRouter();
  const params = useParams();
  const guardianId = params?.guardianId as string;
  
  const [guardian, setGuardian] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (guardianId) {
      // Find guardian by ID
      const foundGuardian = guardiansDetailData[guardianId as keyof typeof guardiansDetailData];
      setGuardian(foundGuardian || null);
      setLoading(false);
    }
  }, [guardianId]);

  const handleEdit = () => {
    router.push(`/admin/guardians/${guardianId}/edit`);
  };

  const handleRemove = () => {
    // Show confirmation dialog or handle removal. this doesn't actually remove the guardian. that'll have to be done with backend work.
    if (window.confirm('Are you sure you want to remove this guardian?')) {
      // Handle removal logic here
      router.push('/admin/guardians');
    }
  };

  const handleBackToGuardians = () => {
    router.push('/admin/guardians');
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
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Guardian Not Found</h2>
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
              <h1 className="text-2xl font-semibold text-gray-900">Guardians</h1>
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
                <span className="text-gray-600 font-medium text-sm">Avatar</span>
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Children</h3>
              {guardian.children.map((child: any, index: number) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Full Name:</span>
                    <p className="text-gray-900">{child.fullName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Enrolled Classes:</span>
                    <p className="text-gray-900">{child.enrolledClasses}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Additional Information:</span>
                    <p className="text-gray-900">{child.additionalInformation}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information & Addressing</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Address:</span>
                  <p className="text-gray-900">{guardian.contactInfo.address}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Phone Number:</span>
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