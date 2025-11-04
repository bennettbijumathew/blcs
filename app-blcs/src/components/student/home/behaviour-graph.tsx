"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface BehavioursProps {
    detentions: number
    incidents: number
    suspensions: number
}

export default function BehaviourGraph(props: BehavioursProps) {
    const behaviours = [
        { name: "Detentions", value: props.detentions, color: "#f59e0b" },
	    { name: "Incidents", value: props.incidents, color: "#ef4444" },
	    { name: "Suspensions", value: props.suspensions, color: "#dc2626" }
    ]

    return (
        <ResponsiveContainer width="100%" height="100%"> 
            <PieChart>
                <Pie
                    key="pie"
                    data={behaviours}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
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
    ) 
}