"use client";
import { useState } from "react";

export default function Conditions() {
  const [conditions, setConditions] = useState([{ id: 1 }]);

  const addCondition = () =>
    setConditions([...conditions, { id: conditions.length + 1 }]);

  const removeCondition = (id: number) =>
    setConditions(conditions.filter((c) => c.id !== id));

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 space-y-6">
      <h2 className="text-lg font-semibold">Condition Information</h2>

      {conditions.map((f) => (
        <div
          key={f.id}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end border-b border-gray-200 pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
        >
          <div>
            <label className="block text-sm font-medium">Condition Name</label>
            <input
              name="conditionName"
              type="text"
              placeholder="E.g. Allergy to Bees"
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Plan of Action</label>
            <input
              name="conditionPlan"
              type="text"
              placeholder="E.g. Use EpiPen"
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          {conditions.length > 1 && (
            <button
              type="button"
              onClick={() => removeCondition(f.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md mt-2 col-span-2"
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addCondition}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        + Add Condition
      </button>
    </div>
  );
}
