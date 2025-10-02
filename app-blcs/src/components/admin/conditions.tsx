"use client";
import { useState } from "react";

export default function Conditions() {
    const [condition, setCondition] = useState([{ id: 1}]);
    const addCondition = () => setCondition([...condition, { id: condition.length + 1}]);

    return (
        <div className="bg-white rounded-lg border border-gray-300 p-6 space-y-6">
            <h2 className="text-lg font-semibold">Condition Information</h2>

            {condition.map((f) => (
                <div key={f.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                </div>
            ))}

            <button type="button" onClick={addCondition} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md">
                + Add Condition
            </button>
        </div>
    )
}
