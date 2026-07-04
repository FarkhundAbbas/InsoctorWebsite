/**
 * InSOCTOR AI Workforce Mode Registry
 * 
 * Defines the three AI operating modes and their phase availability.
 * Consumed by AIGovernanceConfiguration and mode-aware simulation phases.
 */

export const WORKFORCE_MODES = {
  enrich_only: {
    id: 'enrich_only',
    label: 'Enrich Only',
    role: 'Threat Researcher',
    description:
      'InSOCTOR AI enriches the investigation with threat intelligence and context but does not recommend or execute destructive actions.',
    includes: [
      'Artifact extraction',
      'Threat intelligence lookup',
      'MITRE context',
      'Executive findings',
    ],
    excludes: ['No containment', 'No destructive actions'],
    output: 'Fully enriched investigation dossier',
    buttonLabel: 'Run Enrich Only Mode',
    runtimeBehavior:
      'Enrichment and context only. No containment or response automation is allowed.',
    phases: {
      'threat-detection': true,
      'ai-triage': false,
      'threat-intelligence': true,
      'attack-story': false,
      'ai-playbook': false,
      'ai-governance': false,
      'autonomous-response': false,
    },
    skipReason: 'No containment or response automation is allowed.',
  },

  ai_triage: {
    id: 'ai_triage',
    label: 'AI Triage',
    role: 'L1 Analyst',
    description:
      'InSOCTOR AI clusters alerts, creates offenses and cases, generates attack narrative, and recommends response actions for human review.',
    includes: [
      'Alert correlation',
      'Offense creation',
      'Case creation',
      'Threat intelligence',
      'Attack story generation',
      'Response recommendation',
    ],
    excludes: ['No autonomous execution'],
    output: 'Investigation + recommendation',
    buttonLabel: 'Run AI Triage Mode',
    runtimeBehavior:
      'AI Triage mode prepares investigation and recommendations but does not execute response actions.',
    phases: {
      'threat-detection': true,
      'ai-triage': true,
      'threat-intelligence': true,
      'attack-story': true,
      'ai-playbook': 'recommendation', // shown as recommendation, not execution
      'ai-governance': false,
      'autonomous-response': false,
    },
    skipReason:
      'AI Triage mode prepares investigation and recommendations but does not execute response actions.',
  },

  autonomous: {
    id: 'autonomous',
    label: 'Autonomous',
    role: 'L2/L3 Responder',
    description:
      'InSOCTOR AI performs the full investigation lifecycle, generates dynamic actions, requests approval for high-risk actions, and executes approved response workflows.',
    includes: [
      'Alert correlation',
      'Offense and case creation',
      'Threat intelligence',
      'Attack story generation',
      'Dynamic action generation',
      'Governance approval',
      'Approved response execution',
    ],
    excludes: [],
    output: 'Investigation + governed containment',
    buttonLabel: 'Run Autonomous Mode',
    runtimeBehavior:
      'Full autonomous investigation with governed response execution.',
    phases: {
      'threat-detection': true,
      'ai-triage': true,
      'threat-intelligence': true,
      'attack-story': true,
      'ai-playbook': true,
      'ai-governance': true,
      'autonomous-response': true,
    },
    skipReason: null,
  },
};

/**
 * 14 MITRE-tactic-based Master Playbooks
 */
export const MASTER_PLAYBOOKS = [
  { label: 'Master Initial Access Response', status: 'Available' },
  { label: 'Master Execution Response', status: 'Available' },
  { label: 'Master Persistence Remediation', status: 'Available' },
  { label: 'Master Privilege Escalation Response', status: 'Available' },
  { label: 'Master Defense Evasion Response', status: 'Available' },
  { label: 'Master Discovery Triage', status: 'Available' },
  { label: 'Master Lateral Movement Mitigation', status: 'Available' },
  { label: 'Master Collection Mitigation', status: 'Available' },
  { label: 'Master C2 Mitigation', status: 'Available' },
  { label: 'Master Exfiltration Containment', status: 'Available' },
  { label: 'Master Impact Response', status: 'Available' },
  { label: 'Master Recon Triage', status: 'Available' },
  { label: 'Master Resource Development Block', status: 'Available' },
  { label: 'Master Credential Access Playbook', status: 'Selected' },
];

/**
 * Current detection rule for the simulation scenario
 */
export const SELECTED_RULE = {
  name: 'InSOCTOR – Brute Force Attack',
  source: 'Wazuh / SIEM Detection',
  mappedBehavior: 'Repeated authentication failures',
  status: 'Enabled',
};

/**
 * MITRE mapping for the selected rule
 */
export const MITRE_MAPPING = {
  tactic: 'Credential Access',
  technique: 'T1110 – Brute Force',
  reason:
    'Repeated failed authentication attempts indicate credential access behavior.',
};

/**
 * Recommended playbook for the current scenario
 */
export const RECOMMENDED_PLAYBOOK = {
  name: 'Master Credential Access Playbook',
  status: 'Recommended Automatically',
  reason:
    'This rule maps to the Credential Access tactic, so InSOCTOR recommends the Credential Access Master Playbook.',
};
