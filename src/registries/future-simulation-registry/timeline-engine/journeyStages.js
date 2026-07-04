export const journeyStages = [
  {
    id: 'industry',
    label: 'Industry Selection',
    nextLabel: 'Continue to Threat Detection',
    sectionId: 'threat-detection'
  },
  {
    id: 'threat',
    label: 'Threat Detection',
    nextLabel: 'Continue to AI Triage',
    sectionId: 'ai-triage'
  },
  {
    id: 'ai-triage',
    label: 'AI Triage',
    nextLabel: 'Continue to Threat Intelligence',
    sectionId: 'threat-intelligence'
  },
  {
    id: 'threat-intelligence',
    label: 'Threat Intelligence',
    nextLabel: 'Continue to Attack Story',
    sectionId: 'attack-story'
  },
  {
    id: 'attack-story',
    label: 'Attack Story Generation',
    nextLabel: 'Continue to Playbook Builder',
    sectionId: 'ai-playbook'
  },
  {
    id: 'ai-playbook',
    label: 'Playbook Builder',
    nextLabel: 'Continue to Governance Review',
    sectionId: 'ai-governance'
  },
  {
    id: 'ai-governance',
    label: 'Governance Review',
    nextLabel: 'Continue to Response Execution',
    sectionId: 'autonomous-response'
  },
  {
    id: 'autonomous-response',
    label: 'Response Execution',
    nextLabel: 'View Final Outcome',
    sectionId: 'cta-section'
  }
];
