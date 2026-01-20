import React from 'react';
import { AlertCircle } from 'lucide-react';

const issues = [
    { id: 1, title: 'Any-Any Service Usage', count: 12, severity: 'High' },
    { id: 2, title: 'Overly Broad CIDR', count: 8, severity: 'Medium' },
    { id: 3, title: 'Shadowed Rules', count: 5, severity: 'Low' },
    { id: 4, title: 'No Time-Bound Expiry', count: 15, severity: 'Medium' },
];

const RecurringIssues: React.FC = () => {
    return (
        <div className="glass p-6 rounded-xl h-full">
            <h3 className="text-slate-200 font-semibold mb-4">Top Recurring Issues</h3>
            <div className="space-y-3">
                {issues.map((issue) => (
                    <div key={issue.id} className="flex items-center justify-between p-3 rounded-lg bg-[rgba(15,23,42,0.3)] border border-[rgba(148,163,184,0.1)] hover:bg-[rgba(15,23,42,0.5)] transition-colors">
                        <div className="flex items-center gap-3">
                            <AlertCircle size={18} className={
                                issue.severity === 'High' ? 'text-red-400' :
                                    issue.severity === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                            } />
                            <span className="text-slate-300 text-sm">{issue.title}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-slate-400 text-xs">{issue.count} occurrences</span>
                            <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-cyan-500"
                                    style={{ width: `${(issue.count / 20) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecurringIssues;
