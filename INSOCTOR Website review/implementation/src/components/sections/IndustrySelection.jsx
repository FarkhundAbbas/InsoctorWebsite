import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, dashboardTransition, buttonHover } from '../../utils/motion-registry';
import { Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { industryScenarios } from '../../registries/future-simulation-registry/industry-engine/industryScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const IndustrySelection = ({ selectedIndustry, setSelectedIndustry, investigationStarted, setInvestigationStarted }) => {
  const handleStartInvestigation = () => {
    setInvestigationStarted(true);
    setTimeout(() => {
      document.getElementById('threat-detection')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const banking = industryScenarios.find((s) => s.id === 'banking');
  const comingSoon = industryScenarios.filter((s) => s.id !== 'banking');

  return (
    <section id="industry-selection" className="relative min-h-screen w-full flex flex-col items-center justify-start pt-32 pb-24 overflow-hidden border-b border-border/10">

      {/* Background numeral (subtler than before) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/[0.04] font-bold text-[150px] md:text-[250px] select-none tracking-tighter">01</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        <InsoctorAIProtagonist
          phase="Industry Selection"
          status="Ready"
          message={selectedIndustry === 'banking' ? 'InSoctor AI has loaded the banking investigation scenario.' : 'InSoctor AI is ready to load your industry scenario.'}
          positionVariant="top-right"
        />

        {/* Section header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-8 h-px bg-accent-primary" />
              <span className="text-accent-primary text-sm font-bold tracking-widest uppercase">Phase 01 — Select environment</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary tracking-tight">Load an industry scenario</h2>
          </div>
          <p className="text-text-secondary text-lg leading-relaxed max-w-md">
            A live investigation simulation — InSoctor AI walks the full lifecycle on a real sector-specific threat.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">

          {/* Left column: featured Banking + compact coming-soon list */}
          <div className="flex-1 w-full lg:w-1/2 xl:w-5/12 flex flex-col gap-5">

            {/* Featured: Banking (the only live scenario, so lead with it) */}
            <motion.div
              whileHover={!investigationStarted ? { ...buttonHover.hover, borderColor: 'rgba(57,198,224,0.55)' } : {}}
              whileTap={!investigationStarted ? buttonHover.tap : {}}
              onClick={() => { if (!investigationStarted) setSelectedIndustry('banking'); }}
              className={`relative overflow-hidden rounded-2xl p-7 cursor-pointer transition-all duration-300 border bg-background-secondary/60
                ${selectedIndustry === 'banking'
                  ? 'border-accent-primary shadow-[0_0_20px_rgba(57,198,224,0.2)]'
                  : 'border-accent-primary/45'}`}
            >
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-3.5">
                  <div className={`p-3 rounded-xl border ${selectedIndustry === 'banking' ? 'bg-accent-primary/10 text-accent-primary border-accent-primary/30' : 'bg-background-secondary text-text-secondary border-border/20'}`}>
                    {banking && React.createElement(banking.icon, { size: 22 })}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-text-primary">Banking</h3>
                    <span className="text-xs text-text-secondary">Credential access · PCI-DSS</span>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full text-status-success bg-status-success/10 border border-status-success/30">
                  Live scenario
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Impossible-travel logins against a core banking platform. Watch InSoctor AI
                triage, correlate, and contain the account takeover — end to end.
              </p>
              <span className={`inline-flex items-center gap-2 text-sm font-bold ${selectedIndustry === 'banking' ? 'text-status-success' : 'text-accent-primary'}`}>
                {selectedIndustry === 'banking' ? (<><CheckCircle2 size={16} /> Environment selected</>) : (<>Select this environment <ArrowRight size={16} /></>)}
              </span>
            </motion.div>

            {/* Compact coming-soon list (was 5 full "Coming Soon" cards) */}
            <div className="rounded-2xl border border-border/20 bg-background-secondary/30 p-6">
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-text-secondary mb-4">
                More environments — coming soon
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                {comingSoon.map((ind) => (
                  <div key={ind.id} className="flex items-center gap-2.5 text-[13px] font-semibold text-text-secondary border border-border/20 rounded-lg px-3.5 py-2.5">
                    <span className="text-accent-primary/80">{React.createElement(ind.icon, { size: 15 })}</span>
                    {ind.title}
                  </div>
                ))}
              </div>
              <p className="text-xs text-text-secondary/70 leading-relaxed mt-4">
                Want your sector first? Tell us in the demo call.
              </p>
            </div>
          </div>

          {/* Right column: scenario details (logic unchanged) */}
          <div className="flex-1 w-full lg:w-1/2 xl:w-7/12 flex flex-col mt-8 lg:mt-0">
            <AnimatePresence mode="wait">
              {selectedIndustry === 'banking' ? (
                <motion.div
                  key="banking-details"
                  {...dashboardTransition}
                  className="glass-panel rounded-2xl p-6 md:p-8 border border-border/30 shadow-lg flex-1 flex flex-col bg-background-secondary/20"
                >
                  <div className="flex flex-col h-full">

                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-5 border-b border-border/20 pb-4">
                        <h3 className="text-xl font-bold text-text-primary flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                          Environment Loaded
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 text-sm mb-6 bg-background-secondary/60 p-5 rounded-xl border border-border/20 backdrop-blur-sm">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Industry</span>
                          <span className="font-semibold text-text-primary">Banking</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Asset</span>
                          <span className="font-semibold text-text-primary">Core Banking Server</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat</span>
                          <span className="font-semibold text-status-warning flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-status-warning animate-pulse" />
                            RDP Brute Force
                          </span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat Actor</span>
                          <span className="font-semibold text-text-primary">External Source</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Alert Volume</span>
                          <span className="font-semibold text-text-primary">50 Authentication Failures</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Compliance Context</span>
                          <span className="font-semibold text-text-primary">PCI-DSS Sensitive Asset</span>
                        </div>
                        <div className="flex flex-col gap-1.5 col-span-2 mt-2 pt-4 border-t border-border/20">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Risk</span>
                            <span className="font-bold text-status-critical bg-status-critical/10 px-3 py-1 rounded border border-status-critical/20 uppercase tracking-wider text-[11px]">High</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-text-secondary leading-relaxed border-l-2 border-accent-primary/40 pl-4 py-1">
                        The selected environment contains a predefined threat scenario designed to demonstrate the complete autonomous SOC lifecycle.
                      </p>
                    </div>

                    <div className="mb-8 bg-background-primary/40 rounded-xl p-4 border border-border/20">
                      <h4 className="text-[11px] text-text-secondary uppercase tracking-widest font-bold mb-3">Scenario Timeline Preview</h4>
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
                        {['Threat Detection', 'AI Triage', 'Threat Intelligence', 'Attack Story', 'Playbook', 'Governance', 'Response'].map((step, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 flex-shrink-0 opacity-70">
                            <div className="flex items-center justify-center w-4 h-4 rounded-full bg-background-secondary border border-border/30 text-[10px] font-bold text-text-secondary">
                              {idx + 1}
                            </div>
                            <span className="text-[11px] font-semibold text-text-secondary whitespace-nowrap">{step}</span>
                            {idx < 6 && <span className="text-border mx-1 opacity-50">›</span>}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <div className="glass-panel p-5 sm:p-6 rounded-xl border border-accent-primary/40 shadow-[0_0_20px_rgba(57,198,224,0.15)] bg-background-secondary/60 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-primary/5 to-transparent w-[200%] animate-[scan_4s_linear_infinite]" />

                        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                          <div className="space-y-3 flex-1 w-full">
                            <h4 className="text-[11px] text-accent-primary uppercase tracking-widest font-bold mb-2">Investigation Ready</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {['Environment Loaded', 'Threat Scenario Prepared', 'Telemetry Available', 'AI Investigation Ready'].map((status, idx) => (
                                <div key={idx} className="flex items-center gap-2.5">
                                  <CheckCircle2 className="w-4 h-4 text-status-success flex-shrink-0" />
                                  <span className="text-xs font-semibold text-text-primary">{status}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex-shrink-0 w-full sm:w-auto mt-4 sm:mt-0 border-t sm:border-t-0 sm:border-l border-border/30 pt-4 sm:pt-0 sm:pl-6">
                            {!investigationStarted ? (
                              <motion.button
                                whileHover={buttonHover.hover}
                                whileTap={buttonHover.tap}
                                onClick={handleStartInvestigation}
                                className="w-full sm:w-auto px-6 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold text-sm uppercase tracking-wider shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all whitespace-nowrap"
                              >
                                Launch Investigation
                              </motion.button>
                            ) : (
                              <div className="flex flex-col items-center justify-center p-3 bg-status-success/10 rounded-lg border border-status-success/20 w-full sm:w-48">
                                <CheckCircle2 className="w-6 h-6 text-status-success mb-2" />
                                <span className="text-xs text-status-success font-bold uppercase tracking-widest">Active</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  {...fadeIn}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center border border-dashed border-border/30 rounded-2xl p-12 text-center h-full min-h-[400px] glass-panel"
                >
                  <div className="w-16 h-16 rounded-full bg-background-secondary flex items-center justify-center mb-6 opacity-50">
                    <Shield className="w-8 h-8 text-text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">Awaiting Environment Selection</h3>
                  <p className="text-text-secondary max-w-sm">
                    Select the Banking environment to load its threat scenario and intelligence data.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {investigationStarted && (
          <ContinuePhaseCTA targetId="threat-detection" label="Continue to Threat Detection" />
        )}

      </div>
    </section>
  );
};

export default IndustrySelection;
