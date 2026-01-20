import React, { useState } from 'react';
import type { AgentResult } from '../../data/mockData';
import { AlertTriangle, CheckCircle, ArrowRight, FileText, Shield, Copy, Download, ChevronDown, ChevronUp } from 'lucide-react';
import clsx from 'clsx';

interface Step4ResultsProps {
    result: AgentResult;
}

const Step4Results: React.FC<Step4ResultsProps> = ({ result }) => {
    const [expandedFinding, setExpandedFinding] = useState<string | null>(null);

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
            case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'Low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            default: return 'text-slate-400';
        }
    };

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Assessment Results</h2>
                    <div className="flex items-center gap-3">
                        <span className={clsx("px-3 py-1 rounded-full text-sm font-bold border", getRiskColor(result.riskLevel))}>
                            {result.riskLevel} Risk
                        </span>
                        <span className="text-slate-400 text-sm">Score: {result.riskScore}/100</span>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-secondary text-xs">
                        <Download size={14} /> Export PDF
                    </button>
                    <button className="btn btn-primary">
                        <CheckCircle size={16} /> Approve with Changes
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Findings & Recommendations */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Findings */}
                    <div className="glass p-6 rounded-xl">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <AlertTriangle size={20} className="text-amber-400" />
                            Key Findings
                        </h3>
                        <div className="space-y-3">
                            {result.findings.map((finding) => (
                                <div key={finding.id} className="border border-[rgba(148,163,184,0.1)] rounded-lg overflow-hidden bg-[rgba(15,23,42,0.3)]">
                                    <button
                                        onClick={() => setExpandedFinding(expandedFinding === finding.id ? null : finding.id)}
                                        className="w-full flex items-center justify-between p-4 hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className={clsx("w-2 h-2 rounded-full",
                                                finding.severity === 'Critical' ? 'bg-red-500' :
                                                    finding.severity === 'High' ? 'bg-red-400' :
                                                        finding.severity === 'Medium' ? 'bg-amber-400' : 'bg-emerald-400'
                                            )}></span>
                                            <div className="text-left">
                                                <div className="text-sm font-medium text-slate-200">{finding.title}</div>
                                                <div className="text-xs text-slate-500">{finding.category}</div>
                                            </div>
                                        </div>
                                        {expandedFinding === finding.id ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
                                    </button>

                                    {expandedFinding === finding.id && (
                                        <div className="px-4 pb-4 pt-0 bg-[rgba(15,23,42,0.2)] border-t border-[rgba(148,163,184,0.1)]">
                                            <div className="mt-3 text-sm text-slate-400">{finding.description}</div>
                                            <div className="mt-3 flex items-start gap-2 p-3 rounded bg-emerald-500/5 border border-emerald-500/10">
                                                <Shield size={14} className="text-emerald-400 mt-0.5" />
                                                <div>
                                                    <div className="text-xs font-semibold text-emerald-400 uppercase">Suggested Fix</div>
                                                    <div className="text-sm text-slate-300">{finding.remediation}</div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Diff View */}
                    <div className="glass p-6 rounded-xl">
                        <h3 className="text-lg font-semibold text-white mb-4">Recommended Rule Configuration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[rgba(148,163,184,0.2)] rounded-lg overflow-hidden">
                            <div className="bg-red-500/5 p-4 border-r border-[rgba(148,163,184,0.1)]">
                                <div className="text-xs font-bold text-red-400 uppercase mb-3">Original Request</div>
                                <div className="space-y-2 font-mono text-xs">
                                    <div className="flex justify-between"><span className="text-slate-500">Source:</span> <span className="text-slate-300">Any / Broad</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Dest:</span> <span className="text-slate-300">Prod-DB</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Service:</span> <span className="text-red-400 font-bold">ANY</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Logging:</span> <span className="text-red-400">Off</span></div>
                                </div>
                            </div>
                            <div className="bg-emerald-500/5 p-4">
                                <div className="text-xs font-bold text-emerald-400 uppercase mb-3">Agent Recommendation</div>
                                <div className="space-y-2 font-mono text-xs">
                                    <div className="flex justify-between"><span className="text-slate-500">Source:</span> <span className="text-emerald-300">{result.suggestedRule.source || 'Restricted'}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Dest:</span> <span className="text-slate-300">{result.suggestedRule.destination || 'Prod-DB'}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Service:</span> <span className="text-emerald-300 font-bold">{result.suggestedRule.service || 'tcp/443'}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Logging:</span> <span className="text-emerald-300">Enabled</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Actions & Artifacts */}
                <div className="space-y-6">
                    <div className="glass p-6 rounded-xl">
                        <h3 className="text-sm font-semibold text-slate-400 uppercase mb-4">Generated Artifacts</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-3 rounded-lg bg-[rgba(15,23,42,0.4)] border border-[rgba(148,163,184,0.1)] hover:border-cyan-500/30 transition-all group">
                                <div className="flex items-center gap-3">
                                    <FileText size={18} className="text-cyan-400" />
                                    <span className="text-sm text-slate-200">CAB Summary</span>
                                </div>
                                <Copy size={14} className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                            <button className="w-full flex items-center justify-between p-3 rounded-lg bg-[rgba(15,23,42,0.4)] border border-[rgba(148,163,184,0.1)] hover:border-cyan-500/30 transition-all group">
                                <div className="flex items-center gap-3">
                                    <Shield size={18} className="text-purple-400" />
                                    <span className="text-sm text-slate-200">Security Review</span>
                                </div>
                                <Copy size={14} className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                            <button className="w-full flex items-center justify-between p-3 rounded-lg bg-[rgba(15,23,42,0.4)] border border-[rgba(148,163,184,0.1)] hover:border-cyan-500/30 transition-all group">
                                <div className="flex items-center gap-3">
                                    <ArrowRight size={18} className="text-amber-400" />
                                    <span className="text-sm text-slate-200">Rollback Plan</span>
                                </div>
                                <Copy size={14} className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-xl border-t-4 border-t-emerald-500">
                        <h3 className="text-lg font-bold text-white mb-2">Agent Decision</h3>
                        <div className="text-2xl font-bold text-emerald-400 mb-4">{result.decision}</div>
                        <div className="space-y-2">
                            {result.rationale.map((r, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                    <CheckCircle size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                                    {r}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step4Results;
