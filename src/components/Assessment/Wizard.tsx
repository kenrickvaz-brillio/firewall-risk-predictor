import React, { useState } from 'react';
import Step1Context from './Step1Context';
import Step2Input from './Step2Input';
import Step3Analysis from './Step3Analysis';
import Step4Results from './Step4Results';
import { analyzeChange } from '../../data/agentLogic';
import type { AgentResult } from '../../data/mockData';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import clsx from 'clsx';

const Wizard: React.FC = () => {
    const [step, setStep] = useState(1);
    const [data, setData] = useState<any>({
        environment: 'Production',
        firewallId: 'fw-01',
        appId: 'app-02',
        inputText: '',
        source: '',
        destination: '',
        service: '',
        action: 'Allow',
        importFile: null
    });
    const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
    const [result, setResult] = useState<AgentResult | null>(null);

    const handleNext = async () => {
        if (step === 2) {
            setStep(3);
            // Trigger analysis
            const res = await analyzeChange(selectedScenario || 'uc1');
            setResult(res);
            // Step 3 component handles the delay and calls onComplete
        } else {
            setStep(step + 1);
        }
    };

    const handleAnalysisComplete = () => {
        setStep(4);
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    return (
        <div className="max-w-5xl mx-auto">
            {/* Stepper */}
            <div className="mb-8">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 right-0 top-4 h-[2px] bg-[rgba(148,163,184,0.1)] -z-10"></div>
                    {[1, 2, 3, 4].map((s) => (
                        <div key={s} className={clsx(
                            "flex flex-col items-center gap-2 px-2",
                            step >= s ? "text-cyan-400" : "text-slate-600"
                        )}>
                            <div className={clsx(
                                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all",
                                step === s ? "border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]" :
                                    step > s ? "border-cyan-500 bg-cyan-500 text-[#0f172a]" :
                                        "border-slate-700 bg-slate-800 text-slate-500"
                            )}>
                                {step > s ? <ChevronRight size={16} /> : s}
                            </div>
                            <span className="text-xs font-medium uppercase tracking-wide">
                                {s === 1 ? 'Context' : s === 2 ? 'Input' : s === 3 ? 'Analysis' : 'Results'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="min-h-[500px]">
                {step === 1 && <Step1Context data={data} onUpdate={setData} />}
                {step === 2 && <Step2Input data={data} onUpdate={setData} onScenarioSelect={setSelectedScenario} />}
                {step === 3 && <Step3Analysis onComplete={handleAnalysisComplete} />}
                {step === 4 && result && <Step4Results result={result} />}
            </div>

            {/* Footer Actions */}
            {step !== 3 && (
                <div className="mt-8 flex justify-between border-t border-[rgba(148,163,184,0.1)] pt-6">
                    <button
                        onClick={handleBack}
                        disabled={step === 1}
                        className={clsx("btn btn-secondary", step === 1 && "opacity-0 pointer-events-none")}
                    >
                        <ChevronLeft size={16} /> Back
                    </button>

                    {step < 4 && (
                        <button onClick={handleNext} className="btn btn-primary">
                            {step === 2 ? 'Run Analysis' : 'Next Step'} <ChevronRight size={16} />
                        </button>
                    )}

                    {step === 4 && (
                        <button onClick={() => { setStep(1); setResult(null); }} className="btn btn-secondary">
                            Start New Assessment
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Wizard;
