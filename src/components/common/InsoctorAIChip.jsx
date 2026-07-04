import React from 'react';
import { brandAssets } from '../../registries/asset-registry/brandAssets';

const InsoctorAIChip = ({ status = 'monitoring', label }) => {
  // Determine text based on status if label is not provided
  let displayText = label;
  if (!displayText) {
    switch (status) {
      case 'idle':
        displayText = 'InSoctor AI Ready';
        break;
      case 'watching':
        displayText = 'InSoctor AI Watching Threat Stream';
        break;
      case 'active':
        displayText = 'InSoctor AI Active';
        break;
      case 'monitoring':
      default:
        displayText = 'InSoctor AI Monitoring';
        break;
    }
  }

  return (
    <div className="inline-flex items-center space-x-2 glass-panel border border-accent-primary/40 rounded-full px-3 py-1.5 shadow-[0_0_15px_rgba(57,198,224,0.15)] bg-background-secondary/80">
      <div className="relative w-5 h-5 flex items-center justify-center">
        <img 
          src={brandAssets.aiAssistant} 
          alt="InSoctor AI Assistant" 
          className="w-full h-full object-contain"
        />
        {status !== 'idle' && (
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-accent-primary animate-ping" />
        )}
      </div>
      <span className="text-[10px] font-semibold text-accent-primary uppercase tracking-wider">
        {displayText}
      </span>
    </div>
  );
};

export default InsoctorAIChip;
