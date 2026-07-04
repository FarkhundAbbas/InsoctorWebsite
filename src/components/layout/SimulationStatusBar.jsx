import React from 'react';
import { WORKFORCE_MODES } from '../../registries/future-simulation-registry/workforceModes';

const SimulationStatusBar = ({ activeStage, selectedScenario, investigationStarted, triageStatus, enrichmentStatus, asgStatus, playbookStatus, governanceStatus, responseStatus, selectedAIMode }) => {
  const modules = [
    { id: 'industry', label: 'Industry' },
    { id: 'threat', label: 'Threat' },
    { id: 'ai-triage', label: 'AI Triage' },
    { id: 'threat-intelligence', label: 'Threat Intel' },
    { id: 'attack-story', label: 'ASG' },
    { id: 'ai-playbook', label: 'Playbook' },
    { id: 'ai-governance', label: 'Governance' },
    { id: 'autonomous-response', label: 'Response' }
  ];

  const modeConfig = selectedAIMode ? WORKFORCE_MODES[selectedAIMode] : WORKFORCE_MODES.autonomous;
  const modeLabel = modeConfig?.label || 'Autonomous';

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden lg:flex">
      <div className="glass-panel rounded-full px-6 py-3 flex items-center space-x-2 shadow-2xl">
        {/* Mode Chip */}
        <div className="flex flex-col items-center px-3 transition-colors duration-300 w-auto mr-1">
          <span className="text-[8px] uppercase font-bold tracking-widest text-text-secondary/60 mb-0.5">Mode</span>
          <span className="text-[10px] font-bold text-accent-primary uppercase tracking-wider whitespace-nowrap">
            {modeLabel}
          </span>
        </div>
        <div className="w-px h-6 bg-accent-primary/30 mx-1"></div>

        {modules.map((mod, index) => {
          // Check if this phase is skipped in the current mode
          const phaseActive = modeConfig?.phases?.[mod.id];
          const isSkipped = phaseActive === false;

          let statusText = 'Waiting';
          let textColor = 'text-text-secondary/50';
          let dotColor = 'bg-transparent';

          if (isSkipped) {
            statusText = 'Skipped';
            textColor = 'text-text-secondary/30';
            dotColor = 'bg-text-secondary/20';
          } else if (mod.id === 'industry') {
            if (triageStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (investigationStarted) {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (selectedScenario || activeStage === 'industry') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          } 
          else if (mod.id === 'threat') {
            if (triageStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (investigationStarted) {
              statusText = 'Active';
              textColor = 'text-status-critical';
              dotColor = 'bg-status-critical animate-pulse';
            } else if (selectedScenario) {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'ai-triage') {
            if (enrichmentStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (triageStatus === 'case_created') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (triageStatus === 'started' || triageStatus === 'correlating') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (investigationStarted) {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'threat-intelligence') {
            if (asgStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (enrichmentStatus === 'completed') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (enrichmentStatus === 'started' || enrichmentStatus === 'collecting') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (triageStatus === 'case_created') {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'attack-story') {
            if (playbookStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (asgStatus === 'completed') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (asgStatus === 'started' || asgStatus === 'generating') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (enrichmentStatus === 'completed') {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'ai-playbook') {
            if (governanceStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (playbookStatus === 'completed') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (playbookStatus === 'started' || playbookStatus === 'generating') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (asgStatus === 'completed') {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'ai-governance') {
            if (responseStatus !== 'waiting') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (governanceStatus === 'approved' || governanceStatus === 'rejected') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (governanceStatus !== 'waiting') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (playbookStatus === 'completed') {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }
          else if (mod.id === 'autonomous-response') {
            if (responseStatus === 'completed') {
              statusText = 'Completed';
              textColor = 'text-text-primary';
              dotColor = 'bg-status-success';
            } else if (responseStatus === 'started' || responseStatus === 'executing') {
              statusText = 'Active';
              textColor = 'text-accent-primary';
              dotColor = 'bg-accent-primary animate-pulse';
            } else if (governanceStatus === 'approved') {
              statusText = 'Ready';
              textColor = 'text-text-secondary';
              dotColor = 'bg-text-secondary/50';
            }
          }

          return (
            <React.Fragment key={mod.id}>
              <div className={`flex flex-col items-center px-3 transition-colors duration-300 w-24 ${isSkipped ? 'opacity-40' : ''}`}>
                <div className="flex items-center space-x-1.5 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${dotColor} transition-colors duration-300`} />
                  <span className={`text-[9px] uppercase font-bold tracking-widest ${textColor} transition-colors duration-300`}>
                    {statusText}
                  </span>
                </div>
                <span className={`text-xs font-semibold whitespace-nowrap transition-colors duration-300 ${
                  isSkipped ? 'text-text-secondary/30' : statusText !== 'Waiting' ? 'text-text-primary' : 'text-text-secondary/50'
                }`}>
                  {mod.label}
                </span>
              </div>
              {index < modules.length - 1 && (
                <div className="w-px h-6 bg-border/40 mx-1"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default SimulationStatusBar;
