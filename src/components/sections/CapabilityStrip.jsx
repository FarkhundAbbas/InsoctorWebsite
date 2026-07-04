import React from 'react';

// Lifecycle rail — replaces both the old capability chips AND the hero's
// duplicate mission strip. One connected journey, stated once.
const stages = [
  { name: 'Detect', sub: 'AI Triage' },
  { name: 'Investigate', sub: 'Threat Intel' },
  { name: 'Explain', sub: 'Attack Story' },
  { name: 'Plan', sub: 'Playbook AI' },
  { name: 'Govern', sub: 'AI Governance' },
  { name: 'Respond', sub: 'Autonomous' },
];

const CapabilityStrip = () => {
  return (
    <div className="w-full bg-background-secondary border-y border-border/30 py-6 relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-9">
          <span className="hidden lg:block text-[11px] uppercase tracking-[0.18em] font-extrabold text-text-secondary whitespace-nowrap">
            The lifecycle
          </span>
          <div className="flex items-center flex-1 overflow-x-auto scrollbar-hide">
            {stages.map((stage, idx) => (
              <React.Fragment key={stage.name}>
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className={`text-sm font-bold ${idx === 0 ? 'text-accent-primary' : 'text-text-primary'}`}>
                    {stage.name}
                  </span>
                  <span className="text-[11px] text-text-secondary whitespace-nowrap">{stage.sub}</span>
                </div>
                {idx < stages.length - 1 && (
                  <div
                    className="flex-1 min-w-[24px] h-px mx-3.5"
                    style={{
                      background: idx === 0
                        ? 'linear-gradient(90deg, rgba(57,198,224,0.5), rgba(57,198,224,0.12))'
                        : 'rgba(57,198,224,0.12)',
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CapabilityStrip;
