import React from 'react';
import { Server, Globe, Shield, Database, Lock } from 'lucide-react';

const TopologyPage: React.FC = () => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-white">Network Topology</h1>
                <div className="flex gap-2">
                    <span className="flex items-center gap-2 text-xs text-slate-400"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Allowed</span>
                    <span className="flex items-center gap-2 text-xs text-slate-400"><span className="w-3 h-3 rounded-full bg-red-500"></span> Blocked</span>
                </div>
            </div>

            <div className="flex-1 glass rounded-xl relative overflow-hidden bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-[#0f172a]">
                {/* Mock Topology Diagram */}
                <div className="absolute inset-0 flex items-center justify-center">

                    {/* Internet */}
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                        <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center border-2 border-slate-500 shadow-[0_0_20px_rgba(100,116,139,0.2)]">
                            <Globe size={32} className="text-slate-300" />
                        </div>
                        <span className="mt-2 text-sm font-bold text-slate-300">Internet</span>
                    </div>

                    {/* DMZ */}
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[150px] border-2 border-dashed border-amber-500/30 rounded-xl bg-amber-500/5 flex items-center justify-around px-10">
                        <div className="absolute -top-3 left-4 bg-[#0f172a] px-2 text-xs font-bold text-amber-500 uppercase">DMZ Zone</div>

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center">
                                <Server size={24} className="text-amber-400" />
                            </div>
                            <span className="mt-2 text-xs text-amber-300">Web Server</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center">
                                <Server size={24} className="text-amber-400" />
                            </div>
                            <span className="mt-2 text-xs text-amber-300">API Gateway</span>
                        </div>
                    </div>

                    {/* Firewall */}
                    <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20">
                        <div className="w-12 h-12 rounded bg-indigo-600 flex items-center justify-center shadow-lg border-2 border-indigo-400 transform rotate-45">
                            <Shield size={24} className="text-white transform -rotate-45" />
                        </div>
                    </div>

                    {/* Internal */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[200px] border-2 border-dashed border-emerald-500/30 rounded-xl bg-emerald-500/5 flex items-center justify-around px-10">
                        <div className="absolute -top-3 left-4 bg-[#0f172a] px-2 text-xs font-bold text-emerald-500 uppercase">Trusted Zone</div>

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                                <Database size={24} className="text-emerald-400" />
                            </div>
                            <span className="mt-2 text-xs text-emerald-300">Prod DB</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                                <Lock size={24} className="text-emerald-400" />
                            </div>
                            <span className="mt-2 text-xs text-emerald-300">Auth Service</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                                <Server size={24} className="text-emerald-400" />
                            </div>
                            <span className="mt-2 text-xs text-emerald-300">App Server</span>
                        </div>
                    </div>

                    {/* Connections */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        {/* Internet to Firewall */}
                        <line x1="50%" y1="120" x2="50%" y2="22%" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />

                        {/* Firewall to DMZ */}
                        <line x1="50%" y1="28%" x2="50%" y2="33%" stroke="#fbbf24" strokeWidth="2" />

                        {/* DMZ to Internal */}
                        <line x1="50%" y1="48%" x2="50%" y2="65%" stroke="#10b981" strokeWidth="2" />
                    </svg>

                </div>
            </div>
        </div>
    );
};

export default TopologyPage;
