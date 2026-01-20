import React from 'react';
import { Bell, Search, User, ChevronDown } from 'lucide-react';

const TopBar: React.FC = () => {
    return (
        <header className="topbar glass-panel">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-[rgba(15,23,42,0.5)] border border-[rgba(148,163,184,0.1)] rounded-md px-3 py-1.5">
                    <span className="text-xs text-slate-400 uppercase font-semibold">Env</span>
                    <span className="text-sm text-slate-200 font-medium">Production</span>
                    <ChevronDown size={14} className="text-slate-500" />
                </div>

                <div className="flex items-center gap-2 bg-[rgba(15,23,42,0.5)] border border-[rgba(148,163,184,0.1)] rounded-md px-3 py-1.5">
                    <span className="text-xs text-slate-400 uppercase font-semibold">Device</span>
                    <span className="text-sm text-slate-200 font-medium">Palo Alto (Perimeter)</span>
                    <ChevronDown size={14} className="text-slate-500" />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search size={20} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search rules, IPs, objects..."
                        className="pl-10 pr-4 py-1.5 w-64 bg-[rgba(15,23,42,0.5)] border-none focus:ring-1 focus:ring-cyan-500 text-sm"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-[#0f172a]"></span>
                </button>

                <div className="h-8 w-[1px] bg-[rgba(148,163,184,0.2)] mx-2"></div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right">
                        <div className="text-sm font-medium text-white">Alex Chen</div>
                        <div className="text-xs text-cyan-400 font-medium">Security Approver</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-slate-700 to-slate-600 flex items-center justify-center border border-[rgba(148,163,184,0.2)]">
                        <User size={18} className="text-slate-200" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopBar;
