import React, { useEffect, useState } from 'react';
import { getStreamingMessages } from '../../data/agentLogic';
import { Loader2, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

interface Step3AnalysisProps {
    onComplete: () => void;
}

const Step3Analysis: React.FC<Step3AnalysisProps> = ({ onComplete }) => {
    const [logs, setLogs] = useState<string[]>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const messages = getStreamingMessages();

    useEffect(() => {
        if (currentStep < messages.length) {
            const timeout = setTimeout(() => {
                setLogs(prev => [...prev, messages[currentStep]]);
                setCurrentStep(prev => prev + 1);
            }, 800); // Delay between steps
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                onComplete();
            }, 1000);
            return () => clearTimeout(timeout);
        }
    }, [currentStep, messages, onComplete]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
            <div className="w-full max-w-2xl">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 text-cyan-400 mb-4 relative">
                        <Loader2 size={32} className="animate-spin" />
                        <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin"></div>
                    </div>
                    <h2 className="text-2xl font-bold text-white">Agent Analysis in Progress</h2>
                    <p className="text-slate-400 mt-2">Evaluating risk, simulating flows, and checking compliance...</p>
                </div>

                <div className="glass-panel rounded-xl p-6 font-mono text-sm h-[300px] overflow-y-auto custom-scrollbar bg-[#0f172a]">
                    <div className="space-y-3">
                        {logs.map((log, index) => (
                            <div key={index} className="flex items-center gap-3 animate-fade-in">
                                {index < logs.length - 1 ? (
                                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                                ) : (
                                    <Loader2 size={16} className="text-cyan-500 animate-spin shrink-0" />
                                )}
                                <span className={clsx(
                                    index === logs.length - 1 ? "text-cyan-400" : "text-slate-300"
                                )}>
                                    {log}
                                </span>
                            </div>
                        ))}
                        {currentStep < messages.length && (
                            <div className="flex items-center gap-2 opacity-50 pl-7">
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step3Analysis;
