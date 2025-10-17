"use client";
import { useState } from "react";

interface Child {
  id: number
}

export default function Children() {
  const [children, setChildren] = useState<Child[]>([]);

  const addChild = () =>
    setChildren([...children, { id: children.length + 1 }]);

  const removeChild = (id: number) =>
    setChildren(children.filter((child) => child.id !== id));

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 space-y-6">
      <h2 className="text-lg font-semibold">Children</h2>

      {
        children.length > 0
        ?
        (children.map((child) => (
          <div
            key={child.id}
            className="flex items-center space-x-4 border-b border-gray-200 pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
          >
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Child ID
              </label>
              <input
                name={`childId_${child.id}`}
                type="text"
                placeholder="Enter Child ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {children.length > 1 && (
              <button
                type="button"
                onClick={() => removeChild(child.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md mt-6"
              >
                Remove
              </button>
            )}
          </div>
        )))
        :
        null
      }

      {/* {children.map((child) => (
        <div
          key={child.id}
          className="flex items-center space-x-4 border-b border-gray-200 pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
        >
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Child ID
            </label>
            <input
              name={`childId_${child.id}`}
              type="text"
              placeholder="Enter Child ID"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {children.length > 1 && (
            <button
              type="button"
              onClick={() => removeChild(child.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md mt-6"
            >
              Remove
            </button>
          )}
        </div>
      ))} */}

      <button
        type="button"
        onClick={addChild}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
      >
        + Add Another Child
      </button>
    </div>
  );
}
