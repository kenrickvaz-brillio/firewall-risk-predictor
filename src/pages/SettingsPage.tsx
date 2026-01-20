import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Lock, Shield } from 'lucide-react';
import clsx from 'clsx';

const SettingsPage: React.FC = () => {
    const [toggles, setToggles] = useState({
        blockAnyAny: true,
        requireExpiry: true,
        leastPrivilege: true,
        pciMode: false,
        hipaaMode: false
    });

    const toggle = (key: keyof typeof toggles) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-3xl">
            <h1 className="text-2xl font-bold text-white mb-6">Settings & Policy Configuration</h1>

            <div className="space-y-6">
                <div className="glass p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Shield size={20} className="text-cyan-400" />
                        Policy Enforcements (Mock)
                    </h3>
                    <div className="space-y-4">
                        {Object.entries(toggles).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-[rgba(15,23,42,0.3)] border border-[rgba(148,163,184,0.1)]">
                                <span className="text-slate-300 font-medium capitalize">
                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <button
                                    onClick={() => toggle(key as keyof typeof toggles)}
                                    className={clsx("transition-colors", value ? "text-cyan-400" : "text-slate-600")}
                                >
                                    {value ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass p-6 rounded-xl opacity-75">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                            <Lock size={20} className="text-slate-400" />
                            LLM Model Configuration
                        </h3>
                        <span className="text-xs font-bold bg-slate-700 text-slate-300 px-2 py-1 rounded">MANAGED</span>
                    </div>
                    <div className="space-y-4 pointer-events-none">
                        <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase">Model Provider</label>
                            <select className="mt-1 w-full bg-slate-800 border-slate-700 text-slate-500" disabled>
                                <option>Google Gemini 1.5 Pro (Fine-tuned)</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase">Temperature</label>
                            <input type="range" className="w-full mt-1" disabled value="0.2" />
                        </div>
                        <p className="text-xs text-slate-500 italic">
                            * LLM settings are managed centrally by the platform team.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
