import React, { useState } from 'react';

import { FileText, Code, Upload, Zap } from 'lucide-react';
import clsx from 'clsx';

interface Step2InputProps {
    data: any;
    onUpdate: (data: any) => void;
    onScenarioSelect: (scenarioId: string) => void;
}

const Step2Input: React.FC<Step2InputProps> = ({ data, onUpdate, onScenarioSelect }) => {
    const [activeTab, setActiveTab] = useState<'form' | 'text' | 'import'>('text');

    const handleScenarioClick = (id: string) => {
        onScenarioSelect(id);
        // Auto-switch tab based on scenario
        if (id === 'uc1') setActiveTab('text');
        if (id === 'uc2') setActiveTab('import');
        if (id === 'uc3') setActiveTab('form');
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-xl font-semibold text-white mb-2">Input Proposed Change</h2>
                    <p className="text-slate-400 text-sm">Describe the firewall rule change or upload a request.</p>
                </div>

                <div className="flex gap-2">
                    <button onClick={() => handleScenarioClick('uc1')} className="px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md text-xs font-medium hover:bg-blue-500/20 transition-colors flex items-center gap-2">
                        <Zap size={14} /> Demo: Vendor Access
                    </button>
                    <button onClick={() => handleScenarioClick('uc2')} className="px-3 py-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-md text-xs font-medium hover:bg-purple-500/20 transition-colors flex items-center gap-2">
                        <Zap size={14} /> Demo: Rule Cleanup
                    </button>
                    <button onClick={() => handleScenarioClick('uc3')} className="px-3 py-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-md text-xs font-medium hover:bg-amber-500/20 transition-colors flex items-center gap-2">
                        <Zap size={14} /> Demo: New Exposure
                    </button>
                </div>
            </div>

            <div className="glass-panel rounded-xl overflow-hidden">
                <div className="flex border-b border-[rgba(148,163,184,0.1)]">
                    <button
                        onClick={() => setActiveTab('text')}
                        className={clsx("flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors", activeTab === 'text' ? "bg-[rgba(56,189,248,0.1)] text-cyan-400 border-b-2 border-cyan-400" : "text-slate-400 hover:text-slate-200 hover:bg-[rgba(255,255,255,0.02)]")}
                    >
                        <FileText size={16} /> Natural Language
                    </button>
                    <button
                        onClick={() => setActiveTab('form')}
                        className={clsx("flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors", activeTab === 'form' ? "bg-[rgba(56,189,248,0.1)] text-cyan-400 border-b-2 border-cyan-400" : "text-slate-400 hover:text-slate-200 hover:bg-[rgba(255,255,255,0.02)]")}
                    >
                        <Code size={16} /> Structured Form
                    </button>
                    <button
                        onClick={() => setActiveTab('import')}
                        className={clsx("flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors", activeTab === 'import' ? "bg-[rgba(56,189,248,0.1)] text-cyan-400 border-b-2 border-cyan-400" : "text-slate-400 hover:text-slate-200 hover:bg-[rgba(255,255,255,0.02)]")}
                    >
                        <Upload size={16} /> Import Change Set
                    </button>
                </div>

                <div className="p-6 min-h-[300px]">
                    {activeTab === 'text' && (
                        <div className="space-y-4">
                            <p className="text-sm text-slate-400">Paste the change request ticket, email, or Slack message below. The agent will parse it.</p>
                            <textarea
                                className="w-full h-48 bg-[rgba(15,23,42,0.6)] border border-[rgba(148,163,184,0.2)] rounded-lg p-4 text-slate-200 font-mono text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                                placeholder="e.g., Allow vendor network 10.55.0.0/16 to access prod app 10.10.20.0/24 on all ports..."
                                value={data.inputText || ''}
                                onChange={(e) => onUpdate({ ...data, inputText: e.target.value })}
                            />
                        </div>
                    )}

                    {activeTab === 'form' && (
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase">Source</label>
                                    <input type="text" value={data.source || ''} onChange={(e) => onUpdate({ ...data, source: e.target.value })} placeholder="IP, CIDR, or Object" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase">Destination</label>
                                    <input type="text" value={data.destination || ''} onChange={(e) => onUpdate({ ...data, destination: e.target.value })} placeholder="IP, CIDR, or Object" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase">Service / Port</label>
                                    <input type="text" value={data.service || ''} onChange={(e) => onUpdate({ ...data, service: e.target.value })} placeholder="e.g. tcp/443" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase">Action</label>
                                    <select value={data.action || 'Allow'} onChange={(e) => onUpdate({ ...data, action: e.target.value })}>
                                        <option>Allow</option>
                                        <option>Deny</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'import' && (
                        <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-[rgba(148,163,184,0.2)] rounded-lg bg-[rgba(15,23,42,0.3)]">
                            <Upload size={32} className="text-slate-500 mb-3" />
                            <p className="text-slate-300 font-medium">Drag and drop change set file</p>
                            <p className="text-slate-500 text-sm mt-1">Supports JSON, CSV, XML</p>
                            {data.importFile && (
                                <div className="mt-4 px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded text-sm font-mono">
                                    {data.importFile}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Step2Input;
