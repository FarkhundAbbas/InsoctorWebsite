import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, getStandardTransition } from '../../utils/motion-registry';
import { CheckCircle2 } from 'lucide-react';
import { brandAssets } from '../../registries/asset-registry/brandAssets';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';

const proofPoints = [
  'End-to-end L1 automation',
  'Human approval on high-risk actions',
  'Works with your SIEM & EDR',
];

const coreReadout = [
  { label: 'Triage', value: 'Autonomous' },
  { label: 'Response', value: 'Governed' },
  { label: 'Oversight', value: 'Human-in-loop' },
];

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[100vh] w-full flex items-center overflow-hidden bg-background-primary pt-32 pb-20">

      {/* Single background glow, anchored to the AI-core side */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_900px_600px_at_78%_40%,rgba(57,198,224,0.07),transparent_65%)] pointer-events-none" />

      <InsoctorAIProtagonist
        phase="Hero"
        status="Monitoring"
        message="InSoctor AI is monitoring connected environments."
        positionVariant="top-right"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">

        {/* Left: message */}
        <motion.div {...fadeInUp} className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 border border-accent-primary/30 rounded-full px-3.5 py-1.5 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-accent-secondary">Autonomous Security Operations</span>
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.06] mb-6">
            Your SOC, run by AI.<br />
            <span className="text-accent-primary">Governed by you.</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
            InSoctor AI replaces manual L1 triage — it investigates every alert, writes
            the attack story in plain language, and executes response playbooks that
            humans approve.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-10">
            <button className="px-8 py-3.5 rounded-full bg-accent-primary text-background-primary font-bold text-sm shadow-[0_0_28px_rgba(57,198,224,0.35)] hover:bg-accent-secondary transition-colors duration-300">
              Start the investigation
            </button>
            <button className="px-8 py-3.5 rounded-full text-text-primary font-semibold text-sm border border-accent-primary/35 hover:bg-panel transition-colors duration-300">
              Request enterprise demo
            </button>
          </div>

          {/* Honest proof points (replaces fake metric chips) */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 justify-center lg:justify-start border-t border-border/40 pt-5">
            {proofPoints.map((point) => (
              <span key={point} className="flex items-center gap-2 text-[13px] text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-status-success flex-shrink-0" />
                {point}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: AI core */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getStandardTransition('slow', 0.3)}
          className="relative h-[420px] lg:h-[480px] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[320px] h-[320px] lg:w-[400px] lg:h-[400px] border border-border/70 rounded-full"
          >
            <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-accent-primary" />
          </motion.div>
          <div className="absolute w-[260px] h-[260px] lg:w-[320px] lg:h-[320px] border border-dashed border-border/50 rounded-full" />
          <div className="absolute w-[200px] h-[200px] bg-accent-primary/10 blur-[50px] rounded-full" />

          <div className="relative z-10 flex flex-col items-center gap-4">
            <img
              src={brandAssets.shield}
              alt="INSOCTOR Shield"
              className="w-32 lg:w-36 object-contain drop-shadow-[0_0_24px_rgba(57,198,224,0.4)]"
            />
            <div className="bg-background-primary/85 border border-accent-primary/25 rounded-xl px-5 py-4 min-w-[250px] backdrop-blur-md">
              <div className="flex justify-between items-center text-[11px] font-bold tracking-[0.14em] uppercase text-text-primary pb-2.5 border-b border-border/50 mb-2.5">
                <span>InSoctor AI Core</span>
                <span className="flex items-center gap-1.5 text-status-success">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
                  Live
                </span>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-text-secondary">
                {coreReadout.map((row) => (
                  <div key={row.label} className="flex justify-between gap-6">
                    <span>{row.label}</span>
                    <span className="text-accent-secondary font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getStandardTransition('slow', 2)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
      >
        <span className="text-[11px] uppercase tracking-widest text-text-secondary/70 mb-2">Investigation journey begins below</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <svg className="w-4 h-4 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
