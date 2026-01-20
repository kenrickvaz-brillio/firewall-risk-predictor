import React from 'react';
import type { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

interface StatsCardProps {
    title: string;
    value: string | number;
    trend?: string;
    trendUp?: boolean;
    icon: LucideIcon;
    color: 'blue' | 'purple' | 'emerald' | 'amber';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, trend, trendUp, icon: Icon, color }) => {
    const colorMap = {
        blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
        purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
        emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
        amber: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    };

    return (
        <div className="glass p-5 rounded-xl flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-4">
                <div className={clsx("p-2 rounded-lg border", colorMap[color])}>
                    <Icon size={20} />
                </div>
                {trend && (
                    <span className={clsx("text-xs font-medium px-2 py-1 rounded-full", trendUp ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10")}>
                        {trend}
                    </span>
                )}
            </div>
            <div>
                <div className="text-slate-400 text-sm font-medium mb-1">{title}</div>
                <div className="text-2xl font-bold text-white">{value}</div>
            </div>
        </div>
    );
};

export default StatsCard;
