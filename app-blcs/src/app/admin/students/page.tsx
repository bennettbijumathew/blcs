"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/sidebar";
import { PlusIcon } from "@heroicons/react/24/outline";

// temp fluff student data
const studentsData = [
  {
    id: "s001",
    firstName: "Alice",
    lastName: "Johnson",
    grade: "Year 4",
    email: "alice.johnson@email.com",
  },
  {
    id: "s002",
    firstName: "Michael",
    lastName: "Brown",
    grade: "Year 6",
    email: "michael.brown@email.com",
  },
  {
    id: "s003",
    firstName: "Sofia",
    lastName: "Lee",
    grade: "Year 3",
    email: "sofia.lee@email.com",
  },
  {
    id: "s004",
    firstName: "Liam",
    lastName: "Garcia",
    grade: "Year 5",
    email: "liam.garcia@email.com",
  },
  {
    id: "s005",
    firstName: "Emma",
    lastName: "Martinez",
    grade: "Year 2",
    email: "emma.martinez@email.com",
  },
  {
    id: "s006",
    firstName: "Ethan",
    lastName: "Wilson",
    grade: "Year 7",
    email: "ethan.wilson@email.com",
  },
  {
    id: "s007",
    firstName: "Olivia",
    lastName: "Davis",
    grade: "Year 1",
    email: "olivia.davis@email.com",
  },
  {
    id: "s008",
    firstName: "Noah",
    lastName: "Miller",
    grade: "Year 4",
    email: "noah.miller@email.com",
  },
  {
    id: "s009",
    firstName: "Isabella",
    lastName: "Taylor",
    grade: "Year 8",
    email: "isabella.taylor@email.com",
  },
];

// Pagination component
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex justify-center items-center space-x-2 mt-6">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &lt;
      </button>

      {[...Array(totalPages)].map((_, index) => {
        const pageNum = index + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1 rounded ${
              currentPage === pageNum
                ? "bg-gray-200 text-gray-900 font-medium"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {pageNum}
          </button>
        );
      })}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-3 py-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300"
      >
        &gt;
      </button>
    </div>
  );
};

export default function Students() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeSearchTerm, setGradeSearchTerm] = useState("");

  const itemsPerPage = 5; // Show 5 items per page

  // Filter students based on search terms
  const filteredStudents = studentsData.filter((student) => {
    const matchesSearch =
      searchTerm === "" ||
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGradeSearch =
      gradeSearchTerm === "" ||
      student.grade.toLowerCase().includes(gradeSearchTerm.toLowerCase());

    return matchesSearch && matchesGradeSearch;
  });

  // Calculate pagination
  const totalItems = filteredStudents.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentStudents = filteredStudents.slice(startIndex, endIndex);

  // Reset to page 1 when search changes
  const handleSearchChange = (value: string, type: "search" | "grade") => {
    if (type === "search") {
      setSearchTerm(value);
    } else {
      setGradeSearchTerm(value);
    }
    setCurrentPage(1);
  };

  const handleAddStudent = () => {
    // Navigate to student creation page
    router.push("/admin/students/create");
  };

  const handleStudentClick = (studentId: string) => {
    // Navigate to the student detail page
    router.push(`/admin/students/${studentId}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Students</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">Admin User</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Students Content */}
        <div className="p-6">
          {/* Search and Add Section */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Search
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value, "search")}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search students..."
                />
              </div>
              {/* Grade Filter */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Grade
                </label>
                <input
                  type="text"
                  value={gradeSearchTerm}
                  onChange={(e) => handleSearchChange(e.target.value, "grade")}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search by grade..."
                />
              </div>
            </div>

            {/* Add Button */}
            <button
              onClick={handleAddStudent}
              className="inline-flex items-center px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-md hover:bg-green-800 transition-colors"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add
            </button>
          </div>

          {/* Students Table */}
          <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Student ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      First Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Last Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentStudents.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-8 text-center text-gray-500"
                      >
                        {totalItems === 0
                          ? "No students found matching your search criteria."
                          : "No students on this page."}
                      </td>
                    </tr>
                  ) : (
                    currentStudents.map((student) => (
                      <tr
                        key={student.id}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => handleStudentClick(student.id)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                          {student.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {student.firstName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {student.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {student.grade}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {student.email}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {filteredStudents.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

}
