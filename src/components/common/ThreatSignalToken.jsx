import React from 'react';
import { motion } from 'framer-motion';
import { scaleIn } from '../../utils/motion-registry';
import { threatLifecycle } from '../../registries/future-simulation-registry/threatLifecycle';

const ThreatSignalToken = ({ 
  status = 'detected', 
  label, 
  description,
  compact = false 
}) => {
  const config = threatLifecycle[status] || threatLifecycle.detected;
  const displayLabel = label || config.defaultLabel;
  const displayDesc = description || config.defaultDescription;
  
  const { border, shadow, text, bgCore, bgPulse, gradientStart } = config.colorConfig;

  // Render a compact version if requested (useful for inline headers)
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border ${border} ${shadow} bg-panel/80 backdrop-blur-md`}>
        <div className="relative w-2 h-2 flex items-center justify-center">
          <span className={`absolute w-full h-full rounded-full animate-ping ${bgPulse}`}></span>
          <span className={`relative w-1.5 h-1.5 rounded-full ${bgCore}`}></span>
        </div>
        <span className={`text-[10px] uppercase tracking-widest font-bold ${text}`}>
          {displayLabel}
        </span>
      </div>
    );
  }

  // Render the full persistent token card
  return (
    <motion.div 
      {...scaleIn}
      className={`glass-panel rounded-xl overflow-hidden border ${border} ${shadow} bg-panel/90 backdrop-blur-md flex max-w-xs relative z-20 md:absolute md:top-8 md:left-8 xl:left-12 mb-8 md:mb-0 mx-auto md:mx-0 w-full`}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${gradientStart} to-transparent pointer-events-none opacity-20`} />
      
      <div className="p-4 flex items-start gap-4 relative z-10">
        
        {/* Core Visual Element */}
        <div className="relative mt-0.5 flex-shrink-0">
          <div className={`w-8 h-8 rounded-lg border ${border} bg-background-primary/50 flex items-center justify-center`}>
            <div className="relative w-3 h-3 flex items-center justify-center">
              <span className={`absolute w-full h-full rounded-full animate-ping ${bgPulse}`}></span>
              <span className={`relative w-1.5 h-1.5 rounded-full ${bgCore}`}></span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col">
          <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${text}`}>
            {displayLabel}
          </span>
          <span className="text-xs text-text-secondary leading-snug">
            {displayDesc}
          </span>
        </div>
        
      </div>
    </motion.div>
  );
};

export default ThreatSignalToken;
