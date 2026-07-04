import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, fadeIn } from '../../utils/motion-registry';
import { ShieldAlert, Activity, AlertTriangle, Database } from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const ThreatDetectionPreview = ({ selectedScenario, investigationStarted, triageStatus, enrichmentStatus, asgStatus, playbookStatus, governanceStatus, responseStatus }) => {
  const [isDetectionComplete, setIsDetectionComplete] = useState(false);
  
  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;

  return (
    <section id="threat-detection" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          02
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        
        <InsoctorAIProtagonist 
          phase="Threat Detection" 
          status="Watching" 
          message="InSoctor AI is monitoring incoming threat telemetry." 
          positionVariant="top-right" 
        />
        
        {investigationStarted && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="detected" 
              label="Threat Detected"
              description="Suspicious activity identified." 
            />
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mt-16 md:mt-8">
          
          {/* Left Column: Text & State */}
          <div className="flex-1 w-full lg:w-7/12">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-8 h-px bg-accent-primary" />
              <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 02</span>
            </div>
            
            <AnimatePresence mode="wait">
              {!investigationStarted || !activeScenario ? (
                <motion.div
                  key="waiting"
                  {...dashboardTransition}
                >
                  <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                    Awaiting Scenario Selection
                  </h2>
                  <p className="text-text-secondary text-lg mb-8">
                    Select a threat scenario in the previous section to load telemetry and begin the autonomous SOC simulation.
                  </p>
                  
                  <div className="glass-panel p-6 rounded-xl border border-border/30 max-w-md backdrop-blur-xl opacity-50">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse" />
                      <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">System Standby</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="active"
                  {...dashboardTransition}
                  className="w-full"
                >
                  <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">Threat Detection</h2>
                  <p className="text-text-secondary text-lg mb-8">
                    InSoctor AI continuously monitors telemetry streams and automatically identifies suspicious activity requiring investigation.
                  </p>
                  
                  {/* Detection Hero Panel */}
                  <div className="glass-panel p-6 sm:p-8 rounded-xl border border-status-critical/40 bg-background-secondary/50 backdrop-blur-md mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-status-critical/10 blur-[50px] rounded-full pointer-events-none" />
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 border-b border-border/20 pb-4">
                        <h3 className="text-2xl font-bold text-text-primary flex items-center gap-3">
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-critical opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-status-critical"></span>
                          </span>
                          Threat Signal Detected
                        </h3>
                        <div className="mt-3 sm:mt-0 px-3 py-1 bg-status-critical/10 border border-status-critical/30 rounded text-status-critical text-[11px] font-bold uppercase tracking-widest ">
                          Critical
                        </div>
                      </div>
                      <div className="mb-6 bg-status-critical/10 p-4 rounded-lg border border-status-critical/20 flex flex-col gap-1">
                        <span className="text-[11px] text-status-critical uppercase tracking-widest font-bold">Critical Alert Volume</span>
                        <span className="text-xl md:text-2xl font-bold text-status-critical">{phase2.failedAttempts} Events Detected</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat Type</span>
                          <span className="font-semibold text-status-critical">{phase2.detectionType}</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Source</span>
                          <span className="font-mono text-status-warning">{phase2.ipAddress}</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Target</span>
                          <span className="font-semibold text-text-primary">{phase2.target}</span>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Environment</span>
                          <span className="font-semibold text-text-primary">{phase2.environment}</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Confidence</span>
                          <span className="font-semibold text-status-critical">97%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
                    {/* Why This Triggered Investigation */}
                    <div className="glass-panel p-6 rounded-xl border border-border/20 bg-background-secondary/30 flex flex-col justify-center">
                      <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Why This Triggered Investigation</h4>
                      <ul className="space-y-3">
                        {phase2.signals.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <ShieldAlert className="w-4 h-4 text-status-critical flex-shrink-0 mt-0.5 opacity-80" />
                            <span className="text-[13px] text-text-primary/90 leading-tight">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-6">
                      {/* Threat Context */}
                      <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/30 flex-1">
                        <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Threat Context</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest">Threat Category</span>
                            <span className="text-xs font-semibold text-text-primary">{phase2.detectionType}</span>
                          </div>
                          <div className="flex flex-col gap-1 col-span-2">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest">Business Impact</span>
                            <span className="text-xs font-semibold text-text-primary">{phase2.businessRisk}</span>
                          </div>
                          <div className="flex flex-col gap-1 col-span-2">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest">Compliance Impact</span>
                            <span className="text-xs font-semibold text-text-primary">{phase1.complianceContext}</span>
                          </div>
                        </div>
                      </div>

                      {/* Investigation Decision Card */}
                      <div className="glass-panel p-4 rounded-xl border border-status-critical/30 bg-status-critical/5 ">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Investigation Decision</h4>
                          <span className="text-[11px] font-bold text-status-critical uppercase tracking-wider bg-status-critical/10 px-2 py-0.5 rounded">Investigation Required</span>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">
                          The observed activity exceeded predefined security thresholds and matched known attack patterns.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Investigation Timeline Preview */}
                  <div className="mb-8 bg-background-secondary/30 rounded-xl p-5 border border-border/20 max-w-4xl">
                    <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Investigation Progression</h4>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {[
                        { step: 'Threat Detection', state: 'ACTIVE' },
                        { step: 'AI Triage', state: 'READY' },
                        { step: 'Threat Intelligence', state: 'WAITING' },
                        { step: 'ASG', state: 'WAITING' },
                        { step: 'Playbook', state: 'WAITING' },
                        { step: 'Governance', state: 'WAITING' },
                        { step: 'Response', state: 'WAITING' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 flex-shrink-0">
                          <div className={`flex flex-col items-center justify-center min-w-[90px] p-2.5 rounded-lg border ${item.state === 'ACTIVE' ? 'bg-status-critical/10 border-status-critical/40 ' : item.state === 'READY' ? 'bg-accent-primary/10 border-accent-primary/40 ' : 'bg-background-primary/50 border-border/20 opacity-60'}`}>
                            <span className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${item.state === 'ACTIVE' ? 'text-status-critical animate-pulse' : item.state === 'READY' ? 'text-accent-primary' : 'text-text-secondary'}`}>
                              {item.state}
                            </span>
                            <span className={`text-[11px] font-semibold text-center leading-tight ${item.state === 'ACTIVE' ? 'text-text-primary' : 'text-text-secondary'}`}>
                              {item.step}
                            </span>
                          </div>
                          {idx < 6 && <span className="text-border mx-1 opacity-40">›</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6 pl-4 border-l-2 border-accent-primary/40">
                    <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                      <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> Multiple noisy alerts require manual triage.</p>
                      <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI triggers an autonomous investigation workflow.</p>
                      <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> Zero manual L1 analyst effort required to begin the case.</p>
                    </div>
                  </div>

                  {!isDetectionComplete ? (
                    <div className="mt-8 flex flex-col items-start">
                      <motion.button 
                        whileHover={buttonHover.hover}
                        whileTap={buttonHover.tap}
                        onClick={() => setIsDetectionComplete(true)}
                        className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm transition-all"
                      >
                        Start AI Triage
                      </motion.button>
                      <p className="mt-3 text-xs text-text-secondary max-w-sm">
                        Allow InSoctor AI to correlate alerts and determine whether this activity represents a genuine threat.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <ContinuePhaseCTA targetId="ai-triage" label="Continue to AI Triage" />
                    </div>
                  )}
                  
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Visual Animation */}
          <div className="flex-1 w-full lg:w-5/12 flex flex-col justify-center items-center h-[500px] lg:h-auto lg:sticky lg:top-32">
            <AnimatePresence>
              {investigationStarted && activeScenario && (
                <motion.div
                  {...fadeIn}
                  className="relative w-full max-w-sm flex flex-col items-center justify-center py-10"
                >
                  {/* External Source */}
                  <div className="glass-panel p-4 rounded-xl border border-border/30 flex flex-col items-center z-10 w-48 shadow-lg bg-background-secondary/80 backdrop-blur-md">
                    <Activity className="w-6 h-6 text-status-warning mb-2" />
                    <span className="text-[11px] font-bold text-text-primary uppercase tracking-widest">{phase1.threatActor}</span>
                    <span className="text-[11px] text-status-warning font-mono mt-1 bg-status-warning/10 px-2 py-0.5 rounded">{phase2.ipAddress}</span>
                  </div>

                  {/* Connection Line & Threat Signal */}
                  <div className="relative w-full h-32 flex justify-center items-center">
                    <div className="absolute top-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-border/10 via-status-critical/30 to-border/10" />
                    
                    {/* Soft red signal pulse traveling down */}
                    <motion.div
                      className="absolute top-0 w-1 h-12 bg-status-critical/80 rounded-full"
                      animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Threat Signal / Alert Burst Center */}
                    <div className="relative z-10 bg-background-primary p-2.5 rounded-full border border-status-critical/40 ">
                      <div className="w-14 h-14 rounded-full bg-status-critical/10 flex items-center justify-center relative">
                        <AlertTriangle className="w-7 h-7 text-status-critical relative z-10" />
                        
                        {/* Alert Burst Visualization */}
                        <div className="absolute w-[220px] h-[220px] pointer-events-none flex items-center justify-center">
                          {Array.from({ length: 30 }).map((_, i) => {
                            const angle = Math.random() * Math.PI * 2;
                            const radius = 35 + Math.random() * 65;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            
                            return (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 0.5 + Math.random() * 0.5, scale: 1 }}
                                transition={{ delay: Math.random() * 2, duration: 0.8 }}
                                className="absolute w-1.5 h-1.5 rounded-full bg-status-warning "
                                style={{ transform: `translate(${x}px, ${y}px)` }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Alert Burst Label */}
                  <div className="text-center z-20 mt-2 mb-4">
                    <span className="text-[11px] text-status-warning font-bold uppercase tracking-widest bg-background-primary/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-status-warning/30 ">
                      {phase2.failedAttempts} Events Detected
                    </span>
                  </div>

                  {/* Connection Line */}
                  <div className="relative w-full h-24 flex justify-center items-center -mt-6">
                    <div className="absolute top-0 w-px h-full bg-gradient-to-b from-status-critical/30 to-border/10" />
                    {/* Secondary pulse */}
                    <motion.div
                      className="absolute top-0 w-1 h-10 bg-status-critical/50 rounded-full"
                      animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', delay: 1.25 }}
                    />
                  </div>

                  {/* Target Asset */}
                  <div className="glass-panel p-4 rounded-xl border border-status-critical/40 flex flex-col items-center z-10 w-48 bg-status-critical/10 backdrop-blur-md">
                    <Database className="w-6 h-6 text-text-primary mb-2" />
                    <span className="text-[11px] font-bold text-text-primary uppercase tracking-widest text-center">{phase2.target}</span>
                  </div>
                  
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
        
      </div>
    </section>
  );
};

export default ThreatDetectionPreview;
