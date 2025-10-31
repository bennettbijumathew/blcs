"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

interface Child {
  ID: string;
  firstName: string;
  lastName: string;
}

interface Props {
  initialChildren: Child[];
  initialCurrentChildId: string | null;
}

export default function ChildrenTable({ initialChildren, initialCurrentChildId }: Props) {
  const [children] = useState(initialChildren);
  const [currentChild, setCurrentChild] = useState(initialCurrentChildId);
  const router = useRouter();

  const handleSwitch = (childId: string, childFirstName: string, childLastName: string) => {
    setCurrentChild(childId);
    Cookies.set("selectedChildId", childId, { path: '/' });
    Cookies.set("selectedChildFirstName", childFirstName, { path: '/' });
    Cookies.set("selectedChildLastName", childLastName, { path: '/' });
    const childIdSlug = encodeURIComponent(childId.toLowerCase());
    router.push(`/guardian/childrens/${childIdSlug}/dashboard`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">First Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Last Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody>
          {children.map((child) => (
            <tr key={child.ID} className="border-t border-gray-200">
              <td className="px-6 py-4">{child.firstName}</td>
              <td className="px-6 py-4">{child.lastName}</td>
              <td className="px-6 py-4">
                {child.ID === currentChild ? (
                  <span className="text-green-600 font-medium">Selected</span>
                ) : (
                  <span className="text-gray-500">Not Selected</span>
                )}
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => handleSwitch(child.ID, child.firstName, child.lastName)}
                  className="text-emerald-600 hover:underline cursor-pointer"
                >
                  Switch View
                </button>
              </td>
            </tr>
          ))}
          {children.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                No children found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
