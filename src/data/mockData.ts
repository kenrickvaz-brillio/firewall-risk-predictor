
export interface Firewall {
  id: string;
  name: string;
  type: 'Palo Alto' | 'Fortinet' | 'Cisco ASA';
  zones: string[];
}

export interface AppService {
  id: string;
  name: string;
  tags: string[];
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface Rule {
  id: string;
  source: string;
  destination: string;
  service: string;
  action: 'Allow' | 'Deny';
  logging: boolean;
  expiry?: string;
  owner: string;
}

export const FIREWALLS: Firewall[] = [
  { id: 'fw-01', name: 'Prod-Perimeter-FW', type: 'Palo Alto', zones: ['Untrust', 'DMZ', 'Trust'] },
  { id: 'fw-02', name: 'Internal-Seg-FW', type: 'Fortinet', zones: ['Corp', 'Prod-DB', 'PCI'] },
  { id: 'fw-03', name: 'Partner-VPN-FW', type: 'Cisco ASA', zones: ['Vendor', 'JumpHost', 'Corp'] },
];

export const APPS: AppService[] = [
  { id: 'app-01', name: 'HR Portal', tags: ['internal-only', 'pii'], riskLevel: 'Medium' },
  { id: 'app-02', name: 'Payment API', tags: ['pci', 'internet-facing'], riskLevel: 'Critical' },
  { id: 'app-03', name: 'Vendor SFTP', tags: ['vendor', 'file-transfer'], riskLevel: 'High' },
  { id: 'app-04', name: 'Admin VPN', tags: ['mgmt', 'critical'], riskLevel: 'Critical' },
  { id: 'app-05', name: 'Legacy Billing', tags: ['legacy', 'no-patch'], riskLevel: 'High' },
];

export const MOCK_RULES: Rule[] = [
  { id: '101', source: 'Any', destination: 'DMZ_Web', service: 'tcp/443', action: 'Allow', logging: true, owner: 'NetOps' },
  { id: '102', source: 'Corp_Net', destination: 'Prod_DB', service: 'tcp/1433', action: 'Allow', logging: true, owner: 'DBA' },
  { id: '1842', source: 'DMZ', destination: 'Prod-DB', service: 'tcp/1521', action: 'Allow', logging: false, owner: 'Legacy' },
];

export interface Finding {
  id: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  category: string;
  title: string;
  description: string;
  remediation: string;
}

export interface AgentResult {
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  findings: Finding[];
  recommendations: string[];
  suggestedRule: Partial<Rule>;
  rollbackPlan: string[];
  decision: 'Approve' | 'Approve with Changes' | 'Reject';
  rationale: string[];
}

// Scenarios
export const SCENARIOS = {
  USE_CASE_1: {
    id: 'uc1',
    title: 'Vendor Access Request',
    description: 'Vendor requests access to backend service for troubleshooting. Request is vague, proposed rule is overly broad.',
    input: {
      source: 'Vendor_Network (10.55.0.0/16)',
      destination: 'Prod_App_Subnet (10.10.20.0/24)',
      service: 'ANY',
      action: 'Allow',
      logging: false,
      expiry: null
    },
    result: {
      riskScore: 85,
      riskLevel: 'High',
      findings: [
        { id: 'f1', severity: 'Critical', category: 'Least Privilege', title: 'Overbroad Service ANY', description: 'Allowing all services creates a massive attack surface.', remediation: 'Restrict to specific ports (e.g., tcp/443).' },
        { id: 'f2', severity: 'High', category: 'Compliance', title: 'Missing Logging', description: 'Production access must be logged for audit trails.', remediation: 'Enable logging.' },
        { id: 'f3', severity: 'Medium', category: 'Governance', title: 'No Expiry', description: 'Vendor access should be time-bound.', remediation: 'Set expiry to 7 days.' },
        { id: 'f4', severity: 'High', category: 'Segmentation', title: 'Direct Access to Prod', description: 'Vendors should not directly access Prod segments.', remediation: 'Use Jump Host pattern.' }
      ],
      recommendations: [
        'Replace service ANY with tcp/443',
        'Enable traffic logging',
        'Set 7-day expiry',
        'Route via Jump Host'
      ],
      suggestedRule: {
        source: 'Vendor_Network',
        destination: 'Jump_Host',
        service: 'tcp/443',
        action: 'Allow',
        logging: true,
        expiry: '7 days'
      },
      rollbackPlan: ['Disable rule ID NEW-001', 'Terminate active sessions from 10.55.0.0/16'],
      decision: 'Approve with Changes',
      rationale: ['Original request violates Least Privilege', 'Missing logging is a compliance failure', 'Direct vendor access to Prod is prohibited']
    }
  },
  USE_CASE_2: {
    id: 'uc2',
    title: 'Rule Cleanup Outage Risk',
    description: 'Engineer proposes removing an old rule believed unused; agent predicts dependency.',
    input: {
      action: 'Remove Rule #1842',
      details: 'Allow DMZ -> Prod-DB tcp/1521 (Oracle)'
    },
    result: {
      riskScore: 90,
      riskLevel: 'Critical',
      findings: [
        { id: 'f1', severity: 'Critical', category: 'Operational', title: 'Hidden Dependency Detected', description: 'Traffic analysis shows consistent low-frequency hits from "Billing Batch Job".', remediation: 'Do not delete.' },
        { id: 'f2', severity: 'High', category: 'Monitoring', title: 'Health Check Dependency', description: 'Nightly health check uses this flow.', remediation: 'Update health check config before removal.' }
      ],
      recommendations: [
        'Do NOT delete rule immediately',
        'Disable rule with 14-day observation window',
        'Create narrow replacement rule for Billing Job source IP only'
      ],
      suggestedRule: {
        id: '1842 (Disabled)',
        action: 'Deny (Disabled)'
      },
      rollbackPlan: ['Re-enable rule #1842 immediately'],
      decision: 'Reject',
      rationale: ['Removal will cause outage for Billing Batch Job', 'Traffic logs show active usage']
    }
  },
  USE_CASE_3: {
    id: 'uc3',
    title: 'New Internet Exposure',
    description: 'Product team wants to expose a new API. Proposed NAT maps public IP to internal service.',
    input: {
      type: 'NAT + Rule',
      dnat: '203.0.113.10:443 -> 10.10.40.15:443',
      rule: 'Internet -> DMZ_API tcp/443 Allow',
      source: '0.0.0.0/0'
    },
    result: {
      riskScore: 75,
      riskLevel: 'High',
      findings: [
        { id: 'f1', severity: 'High', category: 'Exposure', title: 'Public Internet Exposure', description: 'New entry point from 0.0.0.0/0 created.', remediation: 'Restrict source IPs if possible.' },
        { id: 'f2', severity: 'High', category: 'Security Control', title: 'Missing WAF', description: 'Direct exposure without WAF/Bot protection.', remediation: 'Route through WAF.' },
        { id: 'f3', severity: 'Medium', category: 'Compliance', title: 'No Geo-Restriction', description: 'Global access allowed.', remediation: 'Apply Geo-blocking for non-business regions.' }
      ],
      recommendations: [
        'Restrict to partner CIDRs if possible',
        'Place behind WAF (Web Application Firewall)',
        'Enable Threat Prevention Profile',
        'Implement Rate Limiting'
      ],
      suggestedRule: {
        source: 'Geo_US_UK_Only',
        destination: 'DMZ_API',
        service: 'tcp/443',
        action: 'Allow',
        logging: true
      },
      rollbackPlan: ['Remove DNAT entry', 'Disable firewall rule'],
      decision: 'Approve with Changes',
      rationale: ['Direct internet exposure requires WAF', 'Global access is unnecessary for this API']
    }
  }
} as const;
