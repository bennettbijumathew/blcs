"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/sidebar";
import { PlusIcon } from "@heroicons/react/24/outline";

// temp fluff data
const teachersData = [
  {
    id: "t001",
    firstName: "Alice",
    lastName: "Johnson",
    subject: "Mathematics",
    phoneNumber: "347-826-1934",
  },
  {
    id: "t002",
    firstName: "Mark",
    lastName: "Thompson",
    subject: "English",
    phoneNumber: "508-431-7620",
  },
  {
    id: "t003",
    firstName: "Sophia",
    lastName: "Davis",
    subject: "History",
    phoneNumber: "612-295-8801",
  },
  {
    id: "t004",
    firstName: "Robert",
    lastName: "O'Reilly",
    subject: "Science",
    phoneNumber: "725-903-4478",
  },
  {
    id: "t005",
    firstName: "Olivia",
    lastName: "Martinez",
    subject: "Art",
    phoneNumber: "413-768-2195",
  },
  {
    id: "t006",
    firstName: "James",
    lastName: "Forester",
    subject: "Music",
    phoneNumber: "936-204-5877",
  },
  {
    id: "t007",
    firstName: "Emily",
    lastName: "Mckee",
    subject: "PE",
    phoneNumber: "278-619-3008",
  },
  {
    id: "t008",
    firstName: "Daniel",
    lastName: "Dixon",
    subject: "Computer Science",
    phoneNumber: "810-553-7429",
  },
  {
    id: "t009",
    firstName: "Grace",
    lastName: "Jenkins",
    subject: "Geography",
    phoneNumber: "973-284-1672",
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

export default function Teachers() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [subjectSearchTerm, setSubjectSearchTerm] = useState("");

  const itemsPerPage = 5;

  // Filter teachers based on search terms
  const filteredTeachers = teachersData.filter((teacher) => {
    const matchesSearch =
      searchTerm === "" ||
      teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubjectSearch =
      subjectSearchTerm === "" ||
      teacher.subject.toLowerCase().includes(subjectSearchTerm.toLowerCase());

    return matchesSearch && matchesSubjectSearch;
  });

  // Calculate pagination
  const totalItems = filteredTeachers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTeachers = filteredTeachers.slice(startIndex, endIndex);

  const handleSearchChange = (value: string, type: "search" | "subject") => {
    if (type === "search") {
      setSearchTerm(value);
    } else {
      setSubjectSearchTerm(value);
    }
    setCurrentPage(1);
  };

  const handleAddTeacher = () => {
    router.push("/admin/teachers/create");
  };

  const handleTeacherClick = (teacherId: string) => {
    router.push(`/admin/teachers/${teacherId}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Teachers</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Teachers Content */}
        <div className="p-6">
          {/* Search and Add Section */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Search
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value, "search")}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search teachers..."
                />
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Subject
                </label>
                <input
                  type="text"
                  value={subjectSearchTerm}
                  onChange={(e) =>
                    handleSearchChange(e.target.value, "subject")
                  }
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search by subject..."
                />
              </div>
            </div>

            <button
              onClick={handleAddTeacher}
              className="inline-flex items-center px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-md hover:bg-green-800 transition-colors"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add
            </button>
          </div>

          {/* Teachers Table */}
          <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Teacher ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      First Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Last Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone Number
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentTeachers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-8 text-center text-gray-500"
                      >
                        {totalItems === 0
                          ? "No teachers found matching your search criteria."
                          : "No teachers on this page."}
                      </td>
                    </tr>
                  ) : (
                    currentTeachers.map((teacher) => (
                      <tr
                        key={teacher.id}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => handleTeacherClick(teacher.id)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                          {teacher.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {teacher.firstName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {teacher.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                          {teacher.subject}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {teacher.phoneNumber}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {filteredTeachers.length > 0 && (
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
