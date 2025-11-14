"use client";
import { Vault } from "lucide-react";
import React from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

export default function PieChartPanel({ stats }) {
    const data = Object.entries(stats.courseCount || {}).map(([course, count]) => ({
        name: course,
        value: count,
    }));

    if (data.length === 0) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md text-center text-black">
                No Data available for Pie Chart.
            </div>
        );
    }
    return (
        <div className="bg-white p-6 rounded-xl shadow-md text-black mb-10">
            <h3 className="text-lg font-semibold mb-4 text-blue-700">
                🎓Student Distribution by Course
            </h3>
            <div className="flex justify-center">
                <ResponsiveContainer width="90%" height={350}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={130}
                            fill="#8884d8"
                            label
                        >
                            {data.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}