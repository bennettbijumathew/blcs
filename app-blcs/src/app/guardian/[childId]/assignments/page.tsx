"use client";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";
import Sidebar from "@/components/guardian/common/sidebar";

// Example assignments (replace with API or DB data later)
const assignments = [
  { title: "Math Homework", dueDate: "2025-08-20", status: "Submitted" },
  { title: "Science Project", dueDate: "2025-08-25", status: "Pending" },
  { title: "History Essay", dueDate: "2025-08-10", status: "Overdue" },
];

export default function AssignmentsOverview() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <NavHeader />

      {/* Sidebar + Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 border-r border-gray-200 bg-gray-50">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-6">
            Assignment Overview
          </h1>

          <div className="overflow-hidden shadow-sm ring-1 ring-black/5 sm:rounded-lg bg-white">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Assignment
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Due Date
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {assignments.map((assignment) => (
                  <tr key={assignment.title}>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {assignment.title}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {assignment.dueDate}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium
                          ${
                            assignment.status === "Submitted"
                              ? "bg-green-100 text-green-700"
                              : assignment.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {assignment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
