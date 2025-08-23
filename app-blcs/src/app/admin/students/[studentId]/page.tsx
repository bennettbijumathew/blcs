"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import AdminSidebar from "@/components/admin/sidebar";

// Guardian type
interface Guardian {
  name: string;
  phone: string;
  email: string;
  address: string;
}

// Student type
interface Student {
  id: string;
  firstName: string;
  lastName: string;
  enrolledClasses: string;
  additionalInformation: string;
  guardian: Guardian;
}

// Example student data (mocked). Replace with API/backend later
const studentsDetailData: Record<string, Student> = {
  s001: {
    id: "001",
    firstName: "Coco",
    lastName: "Hull",
    enrolledClasses: "CH1824, EN6834, MH467",
    additionalInformation: "Diabetic Type A",
    guardian: {
      name: "Bianca Hull",
      phone: "406-923-6541",
      email: "jhunt@bices.teachers.edu.au",
      address: "43 Forester Lane",
    },
  },
  s002: {
    id: "002",
    firstName: "Bruce",
    lastName: "Fritz",
    enrolledClasses: "CH1825, EN6835, MH468",
    additionalInformation: "No allergies",
    guardian: {
      name: "Jeff Fritz",
      phone: "508-431-7620",
      email: "jfritz@bices.teachers.edu.au",
      address: "128 Oak Street",
    },
  },
  s003: {
    id: "003",
    firstName: "Hina",
    lastName: "Connelly",
    enrolledClasses: "CH1826, EN6836, MH469",
    additionalInformation: "Lactose intolerant",
    guardian: {
      name: "Hinata Connelly",
      phone: "612-295-8801",
      email: "hconnelly@bices.teachers.edu.au",
      address: "567 Pine Avenue",
    },
  },
};

export default function StudentDetail() {
  const router = useRouter();
  const params = useParams<{ studentId: string }>();
  const studentId = params?.studentId;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (studentId) {
      const foundStudent =
        studentsDetailData[studentId as keyof typeof studentsDetailData];
      setStudent(foundStudent || null);
      setLoading(false);
    }
  }, [studentId]);

  const handleEdit = () => {
    router.push(`/admin/students/${studentId}/edit`);
  };

  const handleRemove = () => {
    if (window.confirm("Are you sure you want to remove this student?")) {
      router.push("/admin/students");
    }
  };

  const handleBackToStudents = () => {
    router.push("/admin/students");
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

  if (!student) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Student Not Found
            </h2>
            <button
              onClick={handleBackToStudents}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Back to Students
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
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToStudents}
                className="text-gray-600 hover:text-gray-800 text-sm font-medium"
              >
                ← Back to Students
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">Students</h1>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">Admin User</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Student Detail Content */}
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

          {/* Student Info */}
          <div className="bg-white rounded-lg border border-gray-300 p-6 mb-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">
                  Avatar
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {student.firstName} {student.lastName}
                </h2>
                <p className="text-gray-600">Student ID: {student.id}</p>
              </div>
            </div>

            {/* Enrollment */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Enrollment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">
                    Enrolled Classes:
                  </span>
                  <p className="text-gray-900">{student.enrolledClasses}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">
                    Additional Information:
                  </span>
                  <p className="text-gray-900">
                    {student.additionalInformation}
                  </p>
                </div>
              </div>
            </div>

            {/* Guardian Info */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Guardian Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Name:</span>
                  <p className="text-gray-900">{student.guardian.name}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Phone:</span>
                  <p className="text-blue-600 hover:text-blue-800 cursor-pointer">
                    {student.guardian.phone}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-blue-600 hover:text-blue-800 cursor-pointer">
                    {student.guardian.email}
                  </p>
                </div>
                <div className="col-span-3">
                  <span className="font-medium text-gray-700">Address:</span>
                  <p className="text-gray-900">{student.guardian.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
