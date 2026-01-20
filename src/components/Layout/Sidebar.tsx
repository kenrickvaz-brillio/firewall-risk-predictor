import React from 'react';
import {
    LayoutDashboard,
    PlusCircle,
    FileText,
    BookOpen,
    Network,
    AlertTriangle,
    BarChart3,
    Settings
} from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
    activePage: string;
    onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'new-assessment', label: 'New Assessment', icon: PlusCircle },
        { id: 'use-cases', label: 'Use Cases', icon: FileText },
        { id: 'rule-library', label: 'Rule Library', icon: BookOpen },
        { id: 'topology', label: 'Topology', icon: Network },
        { id: 'findings', label: 'Findings', icon: AlertTriangle },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="sidebar glass-panel">
            <div className="p-6 border-b border-[rgba(148,163,184,0.1)]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                        <Network className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-lg tracking-tight text-white">NetSec<span className="text-cyan-400">AI</span></span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium",
                                isActive
                                    ? "bg-[rgba(56,189,248,0.1)] text-cyan-400 border border-[rgba(56,189,248,0.2)]"
                                    : "text-slate-400 hover:text-slate-100 hover:bg-[rgba(255,255,255,0.03)]"
                            )}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[rgba(148,163,184,0.1)]">
                <div className="bg-[rgba(15,23,42,0.4)] rounded-lg p-3 border border-[rgba(148,163,184,0.1)]">
                    <div className="text-xs font-medium text-slate-400 mb-2">AI AGENT STATUS</div>
                    <div className="flex items-center gap-2 text-sm text-emerald-400">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Online & Monitoring
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
