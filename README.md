# Firewall Change Risk Predictor - AI Agent Demo

A frontend-only React application demonstrating an AI Agent that analyzes firewall change requests for security and operational risks.

[**Live Demo**](https://witty-smoke-0169f721e.2.azurestaticapps.net)

## Features

- **Dashboard**: Overview of risk distribution and recurring issues.
- **New Assessment Wizard**: 
  - Context selection (Env, Device, App).
  - Input via Natural Language, Form, or File Import.
  - **Streaming AI Analysis**: Simulates real-time agent thinking.
  - **Results**: Risk scoring, findings, rule diffs, and generated artifacts.
- **Topology View**: Visual network diagram.
- **3 Demo Use Cases**:
  1. **Vendor Access**: Detects overbroad access and suggests a Jump Host.
  2. **Rule Cleanup**: Prevents an outage by detecting hidden dependencies.
  3. **New Exposure**: Flags missing WAF for new internet-facing services.

## Tech Stack

- React + TypeScript + Vite
- Vanilla CSS (Glassmorphism design)
- Recharts (Visualization)
- Lucide React (Icons)

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the browser at the URL shown (usually `http://localhost:5173`).

## Demo Instructions

1. Go to **New Assessment**.
2. In Step 2 (Input), click one of the **Demo Scenario** buttons (e.g., "Demo: Vendor Access").
3. Click **Run Analysis**.
4. Watch the agent "think" and view the detailed results.
