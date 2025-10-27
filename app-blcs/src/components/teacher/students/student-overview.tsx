"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface OverviewProps {
    numOfDetentions: number
    numOfIncidents: number
    numOfSuspensions: number
}

export default function StudentOverview(props: OverviewProps) {
    const behaviours = [
        { name: "Detentions", value: props.numOfDetentions, color: "#f59e0b" },
	    { name: "Incidents", value: props.numOfIncidents, color: "#ef4444" },
	    { name: "Suspensions", value: props.numOfSuspensions, color: "#dc2626" }
    ]

    return (
        <>
            <div className="grid grid-cols-3 gap-2 mb-10 text-center">
                <div className="bg-orange-100 p-2 rounded">
                    <div className="text-lg font-bold text-orange-800">{props.numOfDetentions}</div>
                    <div className="text-xs text-orange-600">Detentions</div>
                </div>

                <div className="bg-red-100 p-2 rounded">
                    <div className="text-lg font-bold text-red-800">{props.numOfIncidents}</div>
                    <div className="text-xs text-red-600">Incidents</div>
                </div>
                
                <div className="bg-red-200 p-2 rounded">
                    <div className="text-lg font-bold text-red-900">{props.numOfSuspensions}</div>
                    <div className="text-xs text-red-700">Suspensions</div>
                </div>
            </div>

            <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            key="pie"
                            data={behaviours}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            dataKey="value"
                        >
                        {behaviours.map((entry, index) => (
                            <Cell 
                                fill={entry.color} 
                                key={index}
                            />
                        ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </>
    )
}