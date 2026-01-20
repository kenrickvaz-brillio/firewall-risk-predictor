import React from 'react';
import { ShieldCheck, AlertTriangle, Activity, Clock } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import RiskDistribution from '../components/Dashboard/RiskDistribution';
import RecurringIssues from '../components/Dashboard/RecurringIssues';

const DashboardPage: React.FC = () => {
    return (
        <div className="space-y-6 pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Security Dashboard</h1>
                    <p className="text-slate-400 text-sm">Overview of firewall change risks and agent activity.</p>
                </div>
                <button className="btn btn-primary">
                    <Activity size={16} />
                    Generate Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Assessments (7d)"
                    value="124"
                    trend="+12%"
                    trendUp={true}
                    icon={ShieldCheck}
                    color="blue"
                />
                <StatsCard
                    title="High Risks Prevented"
                    value="18"
                    trend="-5%"
                    trendUp={true}
                    icon={AlertTriangle}
                    color="emerald"
                />
                <StatsCard
                    title="Avg. Risk Score"
                    value="24"
                    trend="-2pts"
                    trendUp={true}
                    icon={Activity}
                    color="purple"
                />
                <StatsCard
                    title="Pending Reviews"
                    value="7"
                    trend="+2"
                    trendUp={false}
                    icon={Clock}
                    color="amber"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
                <RiskDistribution />
                <RecurringIssues />
            </div>

            <div className="glass p-6 rounded-xl">
                <h3 className="text-slate-200 font-semibold mb-4">Recent Assessments</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-[rgba(148,163,184,0.1)]">
                                <th className="pb-3 pl-2">ID</th>
                                <th className="pb-3">Request</th>
                                <th className="pb-3">Requester</th>
                                <th className="pb-3">Risk Score</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-slate-300">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="border-b border-[rgba(148,163,184,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                    <td className="py-3 pl-2 font-mono text-slate-500">REQ-2024-{100 + i}</td>
                                    <td className="py-3">Allow Vendor Access to DB</td>
                                    <td className="py-3">j.doe@company.com</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${i === 2 ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                            {i === 2 ? '85 (High)' : '12 (Low)'}
                                        </span>
                                    </td>
                                    <td className="py-3">
                                        <span className="flex items-center gap-1.5">
                                            <span className={`w-1.5 h-1.5 rounded-full ${i === 2 ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
                                            {i === 2 ? 'Pending Review' : 'Approved'}
                                        </span>
                                    </td>
                                    <td className="py-3 text-slate-500">2 hours ago</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
