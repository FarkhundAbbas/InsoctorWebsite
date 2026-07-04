import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/motion-registry';

const ContinuePhaseCTA = ({ targetId, label }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      {...fadeInUp}
      className="mt-12 flex justify-center w-full relative z-30"
    >
      <a 
        href={`#${targetId}`}
        onClick={handleClick}
        className="group relative inline-flex items-center gap-3 px-6 py-3 bg-panel border border-accent-primary/30 rounded-full hover:bg-accent-primary/10 hover:border-accent-primary/60 transition-all duration-300 shadow-[0_0_15px_rgba(57,198,224,0.1)] hover:shadow-[0_0_20px_rgba(57,198,224,0.3)]"
      >
        <span className="text-sm font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
          {label}
        </span>
        <svg 
          className="w-4 h-4 text-accent-primary group-hover:translate-y-1 transition-transform duration-300" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </motion.div>
  );
};

export default ContinuePhaseCTA;
