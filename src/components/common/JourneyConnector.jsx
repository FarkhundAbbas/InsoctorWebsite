import React from 'react';
import { motion } from 'framer-motion';

const JourneyConnector = ({ isActive }) => {
  return (
    <div className="w-full flex justify-center items-center py-4 relative z-20">
      <div className={`relative flex flex-col items-center ${isActive ? 'opacity-100' : 'opacity-20'}`}>
        
        {/* Glow behind the line when active */}
        {isActive && (
          <div className="absolute top-0 bottom-0 w-8 bg-accent-primary/10 blur-xl rounded-full" />
        )}

        {/* The solid line */}
        <div className={`w-[2px] h-24 ${isActive ? 'bg-accent-primary/50' : 'bg-border/30'} relative overflow-hidden`}>
          {/* The traveling pulse */}
          {isActive && (
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-accent-primary to-transparent"
            />
          )}
        </div>

        {/* The arrowhead */}
        <svg 
          className={`w-4 h-4 -mt-2 ${isActive ? 'text-accent-primary' : 'text-border/30'}`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>

      </div>
    </div>
  );
};

export default JourneyConnector;
