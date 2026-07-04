import React from 'react';
import { motion } from 'framer-motion';
import { brandAssets } from '../../registries/asset-registry/brandAssets';

const InsoctorAIProtagonist = ({ 
  phase = 'Hero', 
  status = 'monitoring', 
  message = 'InSoctor AI is monitoring connected environments.',
  positionVariant = 'top-right'
}) => {
  
  // Define positioning classes based on variant
  const getPositionClasses = () => {
    const baseMobile = "relative mb-8 z-20 flex justify-center w-full";
    const baseDesktop = "md:absolute md:top-8 md:z-20 md:mb-0";
    
    switch (positionVariant) {
      case 'top-left':
        return `${baseMobile} ${baseDesktop} md:left-8 xl:left-12`;
      case 'top-right':
      default:
        return `${baseMobile} ${baseDesktop} md:right-8 xl:right-12`;
    }
  };

  return (
    <div className={getPositionClasses()}>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel border border-accent-primary/40 rounded-xl px-4 py-3 shadow-[0_0_20px_rgba(57,198,224,0.15)] bg-background-secondary/90 backdrop-blur-md flex items-center gap-4 max-w-xs md:max-w-sm"
      >
        <div className="relative w-8 h-8 flex-shrink-0">
          <img 
            src={brandAssets.aiAssistant} 
            alt="InSoctor AI" 
            className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(57,198,224,0.5)]"
          />
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-bold text-accent-primary uppercase tracking-widest">
              Status: {status}
            </span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-primary"></span>
            </span>
          </div>
          <p className="text-xs text-text-primary/90 font-medium leading-snug">
            {message}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default InsoctorAIProtagonist;
