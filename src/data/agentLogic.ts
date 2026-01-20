import { SCENARIOS, type AgentResult } from './mockData';

export const analyzeChange = async (scenarioId: string): Promise<AgentResult> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            switch (scenarioId) {
                case 'uc1':
                    resolve(SCENARIOS.USE_CASE_1.result as unknown as AgentResult);
                    break;
                case 'uc2':
                    resolve(SCENARIOS.USE_CASE_2.result as unknown as AgentResult);
                    break;
                case 'uc3':
                    resolve(SCENARIOS.USE_CASE_3.result as unknown as AgentResult);
                    break;
                default:
                    resolve(SCENARIOS.USE_CASE_1.result as unknown as AgentResult);
            }
        }, 2500); // Simulate processing time
    });
};

export const getStreamingMessages = () => {
    return [
        "Analyzing request context...",
        "Mapping network topology...",
        "Checking against security policies...",
        "Simulating traffic flows...",
        "Scanning for vulnerability exposure...",
        "Calculating risk score...",
        "Generating recommendations..."
    ];
};
