import React from 'react';
import { FIREWALLS, APPS } from '../../data/mockData';
import { Server, Shield, Globe } from 'lucide-react';
import clsx from 'clsx';

interface Step1ContextProps {
    data: any;
    onUpdate: (data: any) => void;
}

const Step1Context: React.FC<Step1ContextProps> = ({ data, onUpdate }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-xl font-semibold text-white mb-2">Select Context</h2>
                <p className="text-slate-400 text-sm">Define the environment and assets involved in this change.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Environment Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Environment</label>
                    <div className="grid grid-cols-1 gap-3">
                        {['Production', 'UAT', 'Development'].map((env) => (
                            <button
                                key={env}
                                onClick={() => onUpdate({ ...data, environment: env })}
                                className={clsx(
                                    "flex items-center gap-3 p-4 rounded-lg border text-left transition-all",
                                    data.environment === env
                                        ? "bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                                        : "bg-[rgba(15,23,42,0.3)] border-[rgba(148,163,184,0.1)] text-slate-400 hover:bg-[rgba(15,23,42,0.5)]"
                                )}
                            >
                                <div className={clsx("p-2 rounded-md", data.environment === env ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-800 text-slate-500")}>
                                    <Globe size={20} />
                                </div>
                                <span className="font-medium">{env}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Firewall Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Firewall Device</label>
                    <div className="space-y-3">
                        {FIREWALLS.map((fw) => (
                            <button
                                key={fw.id}
                                onClick={() => onUpdate({ ...data, firewallId: fw.id })}
                                className={clsx(
                                    "w-full flex items-center gap-3 p-4 rounded-lg border text-left transition-all",
                                    data.firewallId === fw.id
                                        ? "bg-indigo-500/10 border-indigo-500/50 text-white shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                                        : "bg-[rgba(15,23,42,0.3)] border-[rgba(148,163,184,0.1)] text-slate-400 hover:bg-[rgba(15,23,42,0.5)]"
                                )}
                            >
                                <div className={clsx("p-2 rounded-md", data.firewallId === fw.id ? "bg-indigo-500/20 text-indigo-400" : "bg-slate-800 text-slate-500")}>
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <div className="font-medium text-sm">{fw.name}</div>
                                    <div className="text-xs opacity-60">{fw.type}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Application Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Impacted Application</label>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                        {APPS.map((app) => (
                            <button
                                key={app.id}
                                onClick={() => onUpdate({ ...data, appId: app.id })}
                                className={clsx(
                                    "w-full flex items-center gap-3 p-4 rounded-lg border text-left transition-all",
                                    data.appId === app.id
                                        ? "bg-emerald-500/10 border-emerald-500/50 text-white shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                                        : "bg-[rgba(15,23,42,0.3)] border-[rgba(148,163,184,0.1)] text-slate-400 hover:bg-[rgba(15,23,42,0.5)]"
                                )}
                            >
                                <div className={clsx("p-2 rounded-md", data.appId === app.id ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-500")}>
                                    <Server size={20} />
                                </div>
                                <div>
                                    <div className="font-medium text-sm">{app.name}</div>
                                    <div className="flex gap-2 mt-1">
                                        {app.tags.map(tag => (
                                            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 uppercase tracking-wide">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step1Context;
