import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Low', value: 45, color: '#34d399' },
    { name: 'Medium', value: 30, color: '#fbbf24' },
    { name: 'High', value: 15, color: '#f87171' },
    { name: 'Critical', value: 10, color: '#ef4444' },
];

const RiskDistribution: React.FC = () => {
    return (
        <div className="glass p-6 rounded-xl h-full flex flex-col">
            <h3 className="text-slate-200 font-semibold mb-6">Risk Distribution (Last 7 Days)</h3>
            <div className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RiskDistribution;
