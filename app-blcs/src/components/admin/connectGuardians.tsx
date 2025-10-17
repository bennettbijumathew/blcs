"use client";
import { useState } from "react";

export default function Guardians() {
  const [guardians, setGuardian] = useState([{ id: 1 }]);

  const addGuardian = () =>
    setGuardian([...guardians, { id: guardians.length + 1 }]);

  const removeGuardian = (id: number) =>
    setGuardian(guardians.filter((guardian) => guardian.id !== id));

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 space-y-6">
      <h2 className="text-lg font-semibold">Guardian</h2>

      {guardians.map((guardian) => (
        <div
          key={guardian.id}
          className="flex items-center space-x-4 border-b border-gray-200 pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
        >
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Guardian ID
            </label>
            <input
              name={`guardianId_${guardian.id}`}
              type="text"
              placeholder="Enter Guardian ID"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {guardians.length > 1 && (
            <button
              type="button"
              onClick={() => removeGuardian(guardian.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md mt-6"
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addGuardian}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
      >
        + Add Another Guardian
      </button>
    </div>
  );
}
