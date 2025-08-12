"use client";
import Link from "next/link";
import { useState } from "react";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";

// Create slugs for URLs
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

// Example children list (replace with dynamic data)
const childrenList = [
  { name: "John Smith", grade: "Year 4", currentView: true },
  { name: "Samantha Smith", grade: "Year 6", currentView: false },
  { name: "Oliver Smith", grade: "Year 2", currentView: false },
];

export default function ChildrenList() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChildren = childrenList.filter((child) =>
    child.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="content-end justify-items-center min-h-screen">
      <NavHeader />

      <div className="w-max min-h-screen">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="pt-4 text-base font-semibold text-gray-900">
              Children
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              Select a child to view or manage their account.
            </p>

            <div className="mt-2 float-right">
              <input
                id="child-search"
                name="children"
                type="text"
                placeholder="Search for a child"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div className="mt-8 flow-root">
          <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-screen py-2 align-middle sm:px-6 lg:px-8">
              <div className="overflow-hidden shadow-sm ring-1 ring-black/5 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                        Name
                      </th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Grade
                      </th>
                      <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                        Current View
                      </th>
                      <th className="py-3.5 pr-4 pl-3 text-right text-sm font-semibold text-gray-900 sm:pr-6">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredChildren.map((child) => (
                      <tr key={child.name}>
                        <td className="whitespace-nowrap py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:pl-6">
                          {child.name}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {child.grade}
                        </td>
                        <td
                          className={`whitespace-nowrap px-3 py-4 text-sm text-white rounded ${
                            child.currentView ? "bg-green-500" : "bg-gray-400"
                          }`}
                        >
                          {child.currentView ? "Yes" : "No"}
                        </td>
                        <td className="whitespace-nowrap py-4 pr-4 pl-3 text-right text-sm sm:pr-6">
                          <Link
                            href={`/guardian/children/${slugify(child.name)}`}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            Switch View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
