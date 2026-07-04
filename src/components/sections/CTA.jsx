import React from 'react';
import { motion } from 'framer-motion';
import { buttonHover, fadeInUp } from '../../utils/motion-registry';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';

const CTA = () => {
  return (
    <section id="cta-section" className="relative py-32 w-full flex items-center justify-center bg-background-primary overflow-hidden border-t border-border/10">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-accent-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <InsoctorAIProtagonist
          phase="Final CTA"
          status="Complete"
          message="Investigation lifecycle completed by InSoctor AI."
          positionVariant="top-right"
        />
        <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary mb-5 leading-tight mt-8 md:mt-0 tracking-tight">
          Your SOC. Reimagined.
        </h2>
        <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
          Cut alert fatigue, accelerate investigations, and keep humans in charge of
          every high-risk decision.
        </p>

        {/* Two CTAs, one clear primary (was three competing buttons) */}
        <motion.div {...fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <motion.button whileHover={buttonHover.hover} whileTap={buttonHover.tap} className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent-primary text-background-primary font-bold shadow-[0_0_28px_rgba(57,198,224,0.35)]">
            Request demo
          </motion.button>
          <motion.button whileHover={buttonHover.hover} whileTap={buttonHover.tap} className="w-full sm:w-auto px-8 py-4 rounded-full text-text-primary font-semibold border border-accent-primary/35">
            Book a strategy call
          </motion.button>
        </motion.div>

        <p className="text-sm text-text-secondary/60 max-w-lg mx-auto border-t border-border/10 pt-6 mt-6">
          <span className="text-accent-primary/80 font-semibold">InSoctor AI</span> automates the investigation lifecycle while preserving human oversight for high-risk decisions.
        </p>
      </div>
    </section>
  );
};

export default CTA;
