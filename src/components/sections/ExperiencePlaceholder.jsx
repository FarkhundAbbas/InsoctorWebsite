import React from 'react';

const ExperiencePlaceholder = ({ id, title, number }) => {
  return (
    <section id={id} className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-border/10">
      
      {/* Future Three.js Layer Placeholder */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          0{number}
        </span>
      </div>

      {/* Future Animation Layer Placeholder */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      {/* Future Scene Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full h-full flex flex-col justify-center">
        
        {/* Future Content Wrapper */}
        <div className="max-w-2xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-8 h-px bg-accent-primary" />
            <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 0{number}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">
            {title}
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-xl">
            This is a future-ready architectural container for the interactive simulation module. Content, motion, and AI scenarios will be injected here in Phase 2.
          </p>
          
          {/* Future AI Interaction Wrapper Placeholder */}
          <div className="glass-panel p-6 rounded-xl border border-border/30 max-w-md backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse" />
              <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">AI Interaction Layer Pending</span>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full bg-border/20 rounded" />
              <div className="h-2 w-3/4 bg-border/20 rounded" />
              <div className="h-2 w-5/6 bg-border/20 rounded" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperiencePlaceholder;
