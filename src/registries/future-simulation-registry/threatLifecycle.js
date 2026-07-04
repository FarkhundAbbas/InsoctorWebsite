export const threatLifecycle = {
  detected: {
    colorConfig: {
      border: 'border-status-critical/50',
      shadow: 'shadow-[0_0_15px_rgba(239,68,68,0.3)]',
      text: 'text-status-critical',
      bgCore: 'bg-status-critical',
      bgPulse: 'bg-status-critical/30',
      gradientStart: 'from-status-critical/10'
    },
    defaultLabel: 'Threat Detected',
    defaultDescription: 'Suspicious activity identified.'
  },
  correlated: {
    colorConfig: {
      border: 'border-status-warning/50',
      shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.3)]',
      text: 'text-status-warning',
      bgCore: 'bg-status-warning',
      bgPulse: 'bg-status-warning/30',
      gradientStart: 'from-status-warning/10'
    },
    defaultLabel: 'Threat Correlated',
    defaultDescription: 'Duplicate alerts merged.'
  },
  enriched: {
    colorConfig: {
      border: 'border-orange-500/50',
      shadow: 'shadow-[0_0_15px_rgba(249,115,22,0.3)]',
      text: 'text-orange-500',
      bgCore: 'bg-orange-500',
      bgPulse: 'bg-orange-500/30',
      gradientStart: 'from-orange-500/10'
    },
    defaultLabel: 'Threat Enriched',
    defaultDescription: 'Intelligence sources analyzed.'
  },
  explained: {
    colorConfig: {
      border: 'border-accent-primary/50',
      shadow: 'shadow-[0_0_15px_rgba(57,198,224,0.3)]',
      text: 'text-accent-primary',
      bgCore: 'bg-accent-primary',
      bgPulse: 'bg-accent-primary/30',
      gradientStart: 'from-accent-primary/10'
    },
    defaultLabel: 'Threat Explained',
    defaultDescription: 'Attack story generated.'
  },
  playbook_ready: {
    colorConfig: {
      border: 'border-blue-400/50',
      shadow: 'shadow-[0_0_15px_rgba(96,165,250,0.3)]',
      text: 'text-blue-400',
      bgCore: 'bg-blue-400',
      bgPulse: 'bg-blue-400/30',
      gradientStart: 'from-blue-400/10'
    },
    defaultLabel: 'Response Planned',
    defaultDescription: 'Playbook generated.'
  },
  approval_required: {
    colorConfig: {
      border: 'border-purple-400/50',
      shadow: 'shadow-[0_0_15px_rgba(192,132,252,0.3)]',
      text: 'text-purple-400',
      bgCore: 'bg-purple-400',
      bgPulse: 'bg-purple-400/30',
      gradientStart: 'from-purple-400/10'
    },
    defaultLabel: 'Approval Required',
    defaultDescription: 'Governance review pending.'
  },
  contained: {
    colorConfig: {
      border: 'border-status-success/50',
      shadow: 'shadow-[0_0_15px_rgba(45,212,191,0.3)]',
      text: 'text-status-success',
      bgCore: 'bg-status-success',
      bgPulse: 'bg-status-success/30',
      gradientStart: 'from-status-success/10'
    },
    defaultLabel: 'Threat Contained',
    defaultDescription: 'Response completed.'
  }
};
