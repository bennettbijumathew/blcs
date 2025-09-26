"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getIdToken } from "@/components/cognito-token/getToken";

// Create slugs for URLs
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");


// Example children list (replace with dynamic data)
interface Child {
  ID: string;
  firstName: string;
  lastName: string;
};



const apiLink = "http://localhost:3000";


export default function ChildrenList() {
  const [children, setChildren] = useState<Child[]>([]);

  const [search, setSearch] = useState("");
  const filteredChildren = children.filter((child) => `${child.firstName} ${child.lastName}`.toLowerCase().includes(search.toLowerCase()))
  const [currentChildId, setCurrentChildId] = useState<string | null>(null);

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const token = await getIdToken();
        if (!token) throw new Error("User Not Authenticated");
        const response = await fetch(`${apiLink}/guardian/change-child`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error(`Failed: ${response.status}`);
        const data = await response.json();
        setChildren(
          data.map((child: any) => ({
            ID: child.ID,
            firstName: child.firstName,
            lastName: child.lastName
          }))
        );
      } catch (err: any) {
        console.error("Failed", err)
      }
    };
    fetchChildren();
  }, []);

  return (
    <main className="flex-1 pt-4">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">

          {/* description + search in same row */}
          <div className="mt-2 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Children
              </h1>

              <p className="text-sm text-gray-700">
                Select a child to view or manage their account.
              </p>
            </div>

            <input
              id="child-search"
              name="children"
              type="text"
              placeholder="Search for a child"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-64 rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 
                          -outline-offset-1 outline-gray-300 placeholder:text-gray-400 
                          focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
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
                    <tr key={child.ID}>
                      <td className="whitespace-nowrap py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:pl-6">
                        {child.firstName} {child.lastName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        ???
                      </td>
                      <td
                        className={`whitespace-nowrap px-3 py-4 text-sm text-white ${
                          child.ID === currentChildId ? "bg-green-400" : "bg-gray-400"
                        }`}
                      >
                        {child.ID === currentChildId ? "Yes" : "No"}
                      </td>
                      <td className="whitespace-nowrap py-4 pr-4 pl-3 text-right text-sm sm:pr-6">
                        <Link
                          href={`/guardian/${slugify(`${child.firstName}-${child.lastName}`)}`}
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
    </main>
  );
}
